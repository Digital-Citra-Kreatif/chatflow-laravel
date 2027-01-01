import { c as z, _ as s, s as w, g as te, a as ae, u as t, d as g, h as D, b as re, e as C, j as e, r as M } from "./urls-QVWi-iX9.js";
import { o as ce, a as ne, C as ie } from "./value-NOb0PmVP.js";
import { s as H, a as le, S as oe, d as V, c as de, r as fe } from "./status-D6uVWZCj.js";
import { c as $, b as S, e as ue, a as me, o as U, d as W } from "./format-CTxUVgi2.js";
import { T as he } from "./trash-BilKrZQj.js";
const I = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
I.node;
const xe = z(I);
const J = {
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
J.node;
const pe = z(J);
const G = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
G.node;
const ge = z(G);
function q(c) {
  return c == null ? "" : ne(c) ? `${c.value}: ${c.other}` : Array.isArray(c) ? c.map(q).join(", ") : typeof c == "object" ? Object.keys(c).sort().map((o) => `${o}: ${q(c[o])}`).join(", ") : String(c);
}
function je(c, o = {}, u = {}) {
  return c.replace(/\{\{([^{}]*)\}\}/g, (d, n) => {
    const h = /^[ \t\r\n]*(?:(answer|meta):)?([a-z][a-z0-9_]*)[ \t\r\n]*(?:\|([^{}]*))?$/.exec(n);
    if (!h) return "";
    const r = h[1] === "meta" ? u : o, j = h[2];
    return q(ce(r, j) ? r[j] : void 0) || h[3] || "";
  });
}
function K(c, o = {}) {
  const u = o[c.destination_id]?.trim(), d = (n) => u ? w(s("%1$s: “%2$s”"), n, u) : n;
  switch (c.channel) {
    case "admin_mail":
      return d(s("Email to your team"));
    case "autoresponder":
      return d(s("Reply to the visitor"));
    case "chatflow.site_emails":
      return s("Site-wide emails");
    default:
      return s("Custom action");
  }
}
function be(c) {
  switch (c.status) {
    case "sent":
      return { label: s("Sent"), tone: "success" };
    case "failed":
      return { label: s("Sending failed"), tone: "destructive" };
    case "processing":
      return { label: s("Sending…"), tone: "secondary" };
    case "cancelled":
      return { label: s("Cancelled"), tone: "secondary" };
    default:
      return { label: c.attempts > 0 ? s("Being tried again") : s("Waiting to be sent"), tone: "secondary" };
  }
}
function Q(c) {
  return !c || c === "cancelled" ? "" : c.includes("mail_invalid_recipient") ? s("The email address is not valid.") : c.includes("mail_invalid") ? s("The email could not be put together. Check this email in the form.") : c.includes("mail_exception") ? s("The mail server refused it or did not answer.") : c.includes("destination_missing") ? s("This email is no longer in the form.") : c.includes("worker_interrupted") || c.includes("schedule_failed") ? s("Sending was interrupted.") : s("Something went wrong while sending.");
}
function we(c, o, u = {}) {
  let d;
  try {
    d = JSON.parse(c);
  } catch {
    d = {};
  }
  const n = typeof d?.code == "string" ? d.code : c, h = o.find((j) => j.id === Number(d?.deliveryId)), r = h ? K(h, u) : s("Email");
  return n === "manual_retry" ? w(s("%s: sent again by hand"), r) : n.endsWith("_sent") ? w(s("%s: sent"), r) : n.endsWith("_cancelled") ? w(s("%s: cancelled"), r) : w(s("%1$s: not sent. %2$s"), r, Q(n));
}
const A = (c) => c == null ? "" : typeof c == "object" ? JSON.stringify(c) : String(c);
function ye(c) {
  const { utm: o, click_ids: u, query: d, context: n, duration_ms: h, ...r } = c, j = (l) => l && typeof l == "object" ? l : {}, y = {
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
    query: [...new URLSearchParams(A(d))].map(([l, f]) => f ? `${l} = ${f}` : l).join(`
`)
  };
  for (const [l, f] of Object.entries(r)) x[l] = A(f);
  for (const [l, f] of Object.entries(j(o))) x[`utm.${l}`] = A(f);
  for (const [l, f] of Object.entries(j(u))) x[`click_ids.${l}`] = A(f);
  return [.../* @__PURE__ */ new Set([...Object.keys(y), ...Object.keys(x)])].filter((l) => x[l]).map((l) => ({ label: y[l] ?? l, value: x[l] }));
}
function $e({ submissionId: c, config: o }) {
  const u = te("answers", ["conversation", "details", "activity"]), d = ae(o), [n, h] = t.useConfirm(), [r, j] = g.useState(null), [y, x] = g.useState(""), [l, f] = g.useState(!1), [N, k] = g.useState(""), i = D(o, "edit_submissions"), b = new URLSearchParams(window.location.search).get("back") ?? "", p = re.submissions() + (b ? `?${b}` : ""), T = r ? `${r.form?.title.trim() || s("Submission")} · ${$(r.id)}` : $(c);
  t.useBreadcrumbs([{ label: s("Submissions"), href: p }, { label: $(c) }]);
  const P = g.useCallback(() => d.request(`admin/submissions/${c}`).then((a) => {
    j(a), x("");
  }).catch((a) => x(C(a))), [d, c]);
  g.useEffect(() => {
    P();
  }, [P]);
  const _ = async (a, m) => {
    f(!0);
    try {
      return await d.request(`admin/submissions/${c}`, "PATCH", a), await P(), m && t.toast.success(m), !0;
    } catch (v) {
      return t.toast.error(C(v)), !1;
    } finally {
      f(!1);
    }
  }, X = (a) => {
    !r || a === r.status || (a === "trash" ? E() : n(w(s("Change the status to “%s”? You can change it back."), H(a)), () => _({ status: a }, s("Status changed.")), { label: s("Change status") }));
  }, Z = () => n(s("Send this submission’s emails again? Your team and the visitor get them once more."), async () => {
    try {
      await d.request(`admin/submissions/${c}/resend`, "POST", { requestId: crypto.randomUUID() }), t.toast.success(s("The emails are on their way."));
    } catch (a) {
      t.toast.error(C(a));
    }
    return !0;
  }, { label: s("Send again") }), E = () => n(w(s("Move %s to the trash? You can restore it."), $(c)), async () => {
    try {
      await d.request(`admin/submissions/${c}`, "DELETE"), t.toast.success(s("Moved to the trash.")), M.router.visit(p);
    } catch (a) {
      t.toast.error(C(a));
    }
    return !0;
  }, { label: s("Move to trash"), destructive: !0 }), ee = async (a, m) => {
    try {
      await navigator.clipboard.writeText(a), t.toast.success(m);
    } catch {
      t.toast.error(s("Could not copy to the clipboard."));
    }
  };
  if (!r)
    return /* @__PURE__ */ e.jsxs("div", { className: "chatflow-page cf:flex cf:flex-col cf:gap-6", children: [
      /* @__PURE__ */ e.jsx(M.Head, { title: T }),
      /* @__PURE__ */ e.jsx(t.PageHeader, { title: T, back: { href: p, label: s("Submissions") } }),
      y ? /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: y }) : /* @__PURE__ */ e.jsx(t.Skeleton, { className: "cf:h-64 cf:w-full" })
    ] });
  const B = r.form?.schema.steps ?? [], se = B.filter((a) => r.visited.includes(a.id) && Object.prototype.hasOwnProperty.call(r.answers, a.key)), L = ye(r.meta), F = r.notes.filter((a) => a.kind === "note");
  return /* @__PURE__ */ e.jsxs("div", { className: "chatflow-page cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(M.Head, { title: T }),
    h,
    /* @__PURE__ */ e.jsx(
      t.PageHeader,
      {
        title: T,
        description: [
          S(r.createdAt),
          r.durationMs > 0 && w(s("Took %s"), ue(r.durationMs)),
          r.progress < 100 && w(s("%s answered"), me(r.progress))
        ].filter(Boolean).join(" · "),
        back: { href: p, label: s("Submissions") },
        menu: [
          { label: s("Print"), icon: /* @__PURE__ */ e.jsx(pe, {}), onSelect: () => window.print() },
          { label: s("Copy response ID"), icon: /* @__PURE__ */ e.jsx(ie, {}), onSelect: () => {
            ee(r.uuid, s("Response ID copied."));
          } },
          ...i && r.status === "completed" ? [{ label: s("Resend emails"), icon: /* @__PURE__ */ e.jsx(xe, {}), onSelect: Z }] : [],
          ...D(o, "delete_submissions") && r.status !== "trash" ? [{ label: s("Move to trash"), icon: /* @__PURE__ */ e.jsx(he, {}), destructive: !0, onSelect: E }] : []
        ],
        actions: i && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", disabled: l, onClick: () => {
            _({ isRead: !r.isRead });
          }, children: r.isRead ? s("Mark unread") : s("Mark read") }),
          /* @__PURE__ */ e.jsxs(t.Button, { variant: "outline", disabled: l, "aria-pressed": r.isStarred, onClick: () => {
            _({ isStarred: !r.isStarred });
          }, children: [
            /* @__PURE__ */ e.jsx(oe, { className: r.isStarred ? "cf:fill-current cf:text-amber-500" : void 0 }),
            " ",
            r.isStarred ? s("Starred") : s("Star")
          ] })
        ] }),
        children: /* @__PURE__ */ e.jsx(t.Badge, { variant: le(r.status), children: H(r.status) })
      }
    ),
    !r.form && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("The form as it was when this was answered is no longer available; the answers have no questions beside them.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_20rem]", children: [
      /* @__PURE__ */ e.jsxs(t.Tabs, { ...u, className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsxs(t.TabsList, { className: "cf:h-auto! cf:flex-wrap cf:justify-start! cf:gap-y-1 cf:*:min-h-8", children: [
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "answers", children: s("Answers") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "conversation", children: s("Conversation") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "details", children: s("Details") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "activity", children: s("Emails") })
        ] }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "answers", children: /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsxs("dl", { className: "cf:divide-y cf:divide-border", children: [
          (r.form ? se.map((a) => [a.id, a.label || a.key, r.answers[a.key], U(a)]) : Object.entries(r.answers).map(([a, m]) => [a, a, m, void 0])).map(([a, m, v, O]) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1 cf:py-3 cf:sm:grid-cols-[minmax(0,14rem)_1fr] cf:sm:gap-4", children: [
            /* @__PURE__ */ e.jsx("dt", { className: "cf:text-sm cf:text-muted-foreground", children: m }),
            /* @__PURE__ */ e.jsx("dd", { className: "cf:whitespace-pre-wrap cf:break-words", children: W(v, V, O) || "—" })
          ] }, a)),
          !Object.keys(r.answers).length && /* @__PURE__ */ e.jsx("p", { className: "cf:py-3 cf:text-muted-foreground", children: s("No answers yet.") })
        ] }) }) }) }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "conversation", children: /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsx("ol", { className: "cf:flex cf:flex-col cf:gap-3", children: r.visited.map((a) => {
          const m = B.find((v) => v.id === a);
          return m ? /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-col cf:gap-2", children: [
            m.messages.map((v, O) => /* @__PURE__ */ e.jsx("p", { className: "cf:max-w-[80%] cf:self-start cf:rounded-lg cf:bg-muted cf:px-3 cf:py-2 cf:text-sm", children: je(v, r.answers, r.meta) }, O)),
            Object.prototype.hasOwnProperty.call(r.answers, m.key) && /* @__PURE__ */ e.jsx("p", { className: "cf:max-w-[80%] cf:self-end cf:rounded-lg cf:bg-primary cf:px-3 cf:py-2 cf:text-sm cf:text-primary-foreground", children: W(r.answers[m.key], V, U(m)) || s("Skipped") })
          ] }, a) : null;
        }) }) }) }) }),
        /* @__PURE__ */ e.jsxs(t.TabsContent, { value: "details", className: "cf:flex cf:flex-col cf:gap-6", children: [
          /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
            /* @__PURE__ */ e.jsx(Y, { title: s("Visitor"), children: L.length ? /* @__PURE__ */ e.jsx("dl", { className: "cf:divide-y cf:divide-border cf:text-sm", children: L.map(({ label: a, value: m }) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1 cf:py-2 cf:sm:grid-cols-[minmax(0,12rem)_1fr] cf:sm:gap-4", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "cf:text-muted-foreground", children: a }),
              /* @__PURE__ */ e.jsx("dd", { className: "cf:whitespace-pre-wrap cf:break-words cf:min-w-0", children: m })
            ] }, a)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("Nothing was stored: tracking details are off for this form, or the visitor’s browser asks not to be tracked or they did not consent.") }) }),
            /* @__PURE__ */ e.jsx(Y, { title: s("Consent"), children: /* @__PURE__ */ e.jsx(ve, { entries: r.consent }) })
          ] }) }),
          /* @__PURE__ */ e.jsx(t.CollapsibleCard, { title: s("For developers"), defaultOpen: !1, children: /* @__PURE__ */ e.jsxs("dl", { className: "cf:grid cf:grid-cols-[auto_1fr] cf:gap-x-4 cf:gap-y-1 cf:overflow-x-auto cf:text-sm", children: [
            /* @__PURE__ */ e.jsx(R, { label: s("Response ID"), value: r.uuid }),
            /* @__PURE__ */ e.jsx(R, { label: s("Form version"), value: String(r.formVersion) }),
            B.filter((a) => a.key).map((a) => /* @__PURE__ */ e.jsx(R, { label: w(s("Key of “%s”"), a.label || a.key), value: a.key }, a.id))
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "activity", className: "cf:flex cf:flex-col cf:gap-6", children: /* @__PURE__ */ e.jsx(Ce, { api: d, id: c, subjects: r.form?.emailSubjects, canRetry: i }) })
      ] }),
      /* @__PURE__ */ e.jsxs("aside", { className: "cf:flex cf:flex-col cf:gap-6", children: [
        i && /* @__PURE__ */ e.jsxs(t.Card, { children: [
          /* @__PURE__ */ e.jsx(t.CardHeader, { children: /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Status") }) }),
          /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsxs(t.Select, { value: r.status, onValueChange: (a) => X(a), disabled: l, children: [
            /* @__PURE__ */ e.jsx(t.SelectTrigger, { "aria-label": s("Status"), children: /* @__PURE__ */ e.jsx(t.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(t.SelectContent, { children: de.filter((a) => a !== "trash" || a === r.status || D(o, "delete_submissions")).map((a) => /* @__PURE__ */ e.jsx(t.SelectItem, { value: a, children: H(a) }, a)) })
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs(t.Card, { children: [
          /* @__PURE__ */ e.jsx(t.CardHeader, { children: /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Notes") }) }),
          /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
            F.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-3", children: F.map((a) => /* @__PURE__ */ e.jsxs("li", { className: "cf:text-sm", children: [
              /* @__PURE__ */ e.jsx("p", { className: "cf:whitespace-pre-wrap", children: a.message }),
              /* @__PURE__ */ e.jsx("time", { className: "cf:text-xs cf:text-muted-foreground", dateTime: a.createdAt, children: S(a.createdAt) })
            ] }, a.id)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("No notes yet.") }),
            i && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(t.Label, { htmlFor: "cf-note", children: s("Add a private note") }),
                /* @__PURE__ */ e.jsx(t.Textarea, { id: "cf-note", value: N, rows: 3, onChange: (a) => k(a.target.value) })
              ] }),
              /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", disabled: l || !N.trim(), onClick: async () => {
                await _({ note: N }, s("Note added.")) && k("");
              }, children: s("Add note") })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function Y({ title: c, children: o }) {
  return /* @__PURE__ */ e.jsxs("section", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsx("h3", { className: "cf:text-sm cf:font-medium", children: c }),
    o
  ] });
}
function R({ label: c, value: o }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:contents", children: [
    /* @__PURE__ */ e.jsx("dt", { className: "cf:text-muted-foreground", children: c }),
    /* @__PURE__ */ e.jsx("dd", { className: "cf:font-mono", children: o })
  ] });
}
function ve({ entries: c }) {
  const o = Array.isArray(c) ? c : [];
  return o.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-3 cf:text-sm", children: o.map((u, d) => /* @__PURE__ */ e.jsxs("li", { children: [
    /* @__PURE__ */ e.jsx("p", { className: "cf:whitespace-pre-wrap", children: u.text }),
    /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: w(s("Agreed on %s"), S(u.acceptedAt)) })
  ] }, d)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("The visitor was not asked for consent, or did not give it.") });
}
function Ce({ api: c, id: o, subjects: u, canRetry: d }) {
  const [n, h] = g.useState(null), [r, j] = g.useState(1), [y, x] = g.useState(!1), l = g.useRef(0), f = g.useCallback((i) => {
    const b = ++l.current;
    return x(!0), c.request(`admin/submissions/${o}/activity?page=${i}&perPage=50`).then((p) => {
      b === l.current && (h(p), j(p.page));
    }).catch((p) => b === l.current && t.toast.error(C(p))).finally(() => b === l.current && x(!1));
  }, [c, o]);
  g.useEffect(() => {
    f(1);
  }, [f]);
  const N = async (i) => {
    try {
      await c.request(`admin/submissions/${o}/retry`, "POST", { deliveryId: i }), t.toast.success(s("The email is on its way.")), await f(r);
    } catch (b) {
      t.toast.error(C(b));
    }
  }, k = !!(n && (n.items.length >= n.perPage || n.deliveries.length >= n.perPage));
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(t.Card, { children: [
      /* @__PURE__ */ e.jsxs(t.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Email deliveries") }),
        /* @__PURE__ */ e.jsxs(t.Button, { variant: "ghost", size: "sm", disabled: y, onClick: () => {
          f(r);
        }, children: [
          /* @__PURE__ */ e.jsx(ge, {}),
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
            d && /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", className: "cf:w-px", children: /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: s("Actions") }) })
          ] }) }),
          /* @__PURE__ */ e.jsx(t.TableBody, { role: "rowgroup", children: n.deliveries.map((i) => {
            const b = be(i), p = Q(i.last_error);
            return /* @__PURE__ */ e.jsxs(t.TableRow, { role: "row", children: [
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "title", children: /* @__PURE__ */ e.jsx("div", { className: "cf:max-w-80 cf:whitespace-normal", children: K(i, u) }) }),
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "field", "data-label": s("Status"), children: /* @__PURE__ */ e.jsxs("div", { children: [
                /* @__PURE__ */ e.jsx(t.Badge, { variant: b.tone, children: b.label }),
                p && /* @__PURE__ */ e.jsx("p", { className: "cf:mt-1 cf:text-xs cf:whitespace-normal cf:text-muted-foreground", children: p })
              ] }) }),
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "field", "data-label": s("Attempts"), className: "cf:tabular-nums", children: i.attempts }),
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "field", "data-label": s("Date"), className: "cf:whitespace-nowrap", children: S(i.created_at) }),
              d && /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "trash-actions", children: /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: y || !fe(i), onClick: () => {
                N(i.id);
              }, children: i.status === "sent" ? s("Send again") : s("Try again") }) })
            ] }, i.id);
          }) })
        ] }),
        n && n.items.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: n.items.map((i) => /* @__PURE__ */ e.jsxs("li", { children: [
          /* @__PURE__ */ e.jsx("time", { className: "cf:text-muted-foreground", dateTime: i.created_at, children: S(i.created_at) }),
          " · ",
          we(i.body, n.deliveries, u)
        ] }, i.id)) }),
        (r > 1 || k) && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: y || r <= 1, onClick: () => {
            f(r - 1);
          }, children: s("Previous page") }),
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: y || !k, onClick: () => {
            f(r + 1);
          }, children: s("Next page") })
        ] })
      ] })
    ] }),
    n && n.deliveries.length > 0 && /* @__PURE__ */ e.jsx(t.CollapsibleCard, { title: s("For developers"), defaultOpen: !1, children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:overflow-x-auto cf:font-mono cf:text-sm cf:whitespace-nowrap", children: n.deliveries.map((i) => /* @__PURE__ */ e.jsx("li", { children: ["#" + i.id, i.channel, i.destination_id, i.status, i.last_error].filter(Boolean).join(" · ") }, i.id)) }) })
  ] });
}
export {
  $e as default
};
