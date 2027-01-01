import { c as q, _ as s, s as y, h as R, g as ne, a as ce, u as t, d as b, b as ie, e as C, j as e, r as E } from "./urls-N6zK0isY.js";
import { o as le, a as oe, C as de } from "./value-BIR_Rf4G.js";
import { s as L, a as fe, S as ue, d as V, f as me, g as he, r as xe } from "./status-BFlAQDwv.js";
import { c as O, b as T, e as pe, a as ge, o as I, d as W } from "./format-DVuK4nP2.js";
import { T as je } from "./trash-B5iz444y.js";
const J = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
J.node;
const be = q(J);
const K = {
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
K.node;
const we = q(K);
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
const ye = q(G);
function H(a) {
  return a == null ? "" : oe(a) ? `${a.value}: ${a.other}` : Array.isArray(a) ? a.map(H).join(", ") : typeof a == "object" ? Object.keys(a).sort().map((i) => `${i}: ${H(a[i])}`).join(", ") : String(a);
}
function ve(a, i = {}, f = {}) {
  return a.replace(/\{\{([^{}]*)\}\}/g, (d, c) => {
    const h = /^[ \t\r\n]*(?:(answer|meta):)?([a-z][a-z0-9_]*)[ \t\r\n]*(?:\|([^{}]*))?$/.exec(c);
    if (!h) return "";
    const r = h[1] === "meta" ? f : i, x = h[2];
    return H(le(r, x) ? r[x] : void 0) || h[3] || "";
  });
}
function X(a, i = {}) {
  const f = i[a.destination_id]?.trim(), d = (c) => f ? y(s("%1$s: “%2$s”"), c, f) : c;
  switch (a.channel) {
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
function Ce(a) {
  switch (a.status) {
    case "sent":
      return { label: s("Sent"), tone: "success" };
    case "failed":
      return { label: s("Sending failed"), tone: "destructive" };
    case "processing":
      return { label: s("Sending…"), tone: "secondary" };
    case "cancelled":
      return { label: s("Cancelled"), tone: "secondary" };
    default:
      return { label: a.attempts > 0 ? s("Being tried again") : s("Waiting to be sent"), tone: "secondary" };
  }
}
function Q(a) {
  return !a || a === "cancelled" ? "" : a.includes("mail_invalid_recipient") ? s("The email address is not valid.") : a.includes("mail_invalid") ? s("The email could not be put together. Check this email in the form.") : a.includes("mail_exception") ? s("The mail server refused it or did not answer.") : a.includes("destination_missing") ? s("This email is no longer in the form.") : a.includes("worker_interrupted") || a.includes("schedule_failed") ? s("Sending was interrupted.") : s("Something went wrong while sending.");
}
function Ne(a, i, f = {}) {
  let d;
  try {
    d = JSON.parse(a);
  } catch {
    d = {};
  }
  const c = typeof d?.code == "string" ? d.code : a, h = i.find((x) => x.id === Number(d?.deliveryId)), r = h ? X(h, f) : s("Email");
  return c === "manual_retry" ? y(s("%s: sent again by hand"), r) : c.endsWith("_sent") ? y(s("%s: sent"), r) : c.endsWith("_cancelled") ? y(s("%s: cancelled"), r) : y(s("%1$s: not sent. %2$s"), r, Q(c));
}
const Z = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function ke(a) {
  return [...new Set((Array.isArray(a) ? a : [a]).filter((i) => typeof i == "string" && Z.test(i)))].slice(0, 10);
}
async function Se(a, i) {
  if (!R(a.config, "view_submissions") || !Z.test(i)) throw new Error(s("File download denied or unavailable."));
  const f = new URL(a.urlFor(`admin/uploads/${i}`));
  if (f.origin !== location.origin || f.username || f.password || f.hash || [...f.searchParams.keys()].some((p) => p !== "rest_route")) throw new Error(s("Invalid file download destination."));
  const d = await fetch(f.href, { credentials: "same-origin", cache: "no-store", redirect: "error", headers: { "X-CSRF-TOKEN": a.config.nonce } });
  if (!d.ok) throw new Error(s("File download denied or unavailable."));
  const c = await d.blob(), h = URL.createObjectURL(c), r = document.createElement("a"), x = d.headers.get("content-disposition")?.match(/filename="?([^";]+)"?/)?.[1]?.replace(/[^\w. -]/g, "").slice(0, 150);
  r.href = h, r.download = x || `chatflow-upload-${i}`, document.body.append(r);
  try {
    r.click();
  } finally {
    r.remove(), setTimeout(() => URL.revokeObjectURL(h), 1e3);
  }
}
const P = (a) => a == null ? "" : typeof a == "object" ? JSON.stringify(a) : String(a);
function Te(a) {
  const { utm: i, click_ids: f, query: d, context: c, duration_ms: h, ...r } = a, x = (o) => o && typeof o == "object" ? o : {}, p = {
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
  }, g = {
    query: [...new URLSearchParams(P(d))].map(([o, u]) => u ? `${o} = ${u}` : o).join(`
`)
  };
  for (const [o, u] of Object.entries(r)) g[o] = P(u);
  for (const [o, u] of Object.entries(x(i))) g[`utm.${o}`] = P(u);
  for (const [o, u] of Object.entries(x(f))) g[`click_ids.${o}`] = P(u);
  return [.../* @__PURE__ */ new Set([...Object.keys(p), ...Object.keys(g)])].filter((o) => g[o]).map((o) => ({ label: p[o] ?? o, value: g[o] }));
}
function De({ submissionId: a, config: i }) {
  const f = ne("answers", ["conversation", "details", "activity"]), d = ce(i), [c, h] = t.useConfirm(), [r, x] = b.useState(null), [p, g] = b.useState(""), [o, u] = b.useState(!1), [N, k] = b.useState(""), l = R(i, "edit_submissions"), w = new URLSearchParams(window.location.search).get("back") ?? "", j = ie.submissions() + (w ? `?${w}` : ""), _ = r ? `${r.form?.title.trim() || s("Submission")} · ${O(r.id)}` : O(a);
  t.useBreadcrumbs([{ label: s("Submissions"), href: j }, { label: O(a) }]);
  const B = b.useCallback(() => d.request(`admin/submissions/${a}`).then((n) => {
    x(n), g("");
  }).catch((n) => g(C(n))), [d, a]);
  b.useEffect(() => {
    B();
  }, [B]);
  const $ = async (n, m) => {
    u(!0);
    try {
      return await d.request(`admin/submissions/${a}`, "PATCH", n), await B(), m && t.toast.success(m), !0;
    } catch (v) {
      return t.toast.error(C(v)), !1;
    } finally {
      u(!1);
    }
  }, ee = (n) => {
    if (!r || n === r.status) return;
    if (n === "trash") return F();
    const m = he(n);
    c(
      m ?? y(s("Change the status to “%s”? You can change it back."), L(n)),
      () => $({ status: n }, s("Status changed.")),
      { label: s("Change status"), destructive: !!m }
    );
  }, se = () => c(s("Send this submission’s emails again? Your team and the visitor get them once more."), async () => {
    try {
      await d.request(`admin/submissions/${a}/resend`, "POST", { requestId: crypto.randomUUID() }), t.toast.success(s("The emails are on their way."));
    } catch (n) {
      t.toast.error(C(n));
    }
    return !0;
  }, { label: s("Send again") }), F = () => c(y(s("Move %s to the trash? You can restore it."), O(a)), async () => {
    try {
      await d.request(`admin/submissions/${a}`, "DELETE"), t.toast.success(s("Moved to the trash.")), E.router.visit(j);
    } catch (n) {
      t.toast.error(C(n));
    }
    return !0;
  }, { label: s("Move to trash"), destructive: !0 }), te = async (n, m) => {
    try {
      await navigator.clipboard.writeText(n), t.toast.success(m);
    } catch {
      t.toast.error(s("Could not copy to the clipboard."));
    }
  };
  if (!r)
    return /* @__PURE__ */ e.jsxs("div", { className: "chatflow-page cf:flex cf:flex-col cf:gap-6", children: [
      /* @__PURE__ */ e.jsx(E.Head, { title: _ }),
      /* @__PURE__ */ e.jsx(t.PageHeader, { title: _, back: { href: j, label: s("Submissions") } }),
      p ? /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: p }) : /* @__PURE__ */ e.jsx(t.Skeleton, { className: "cf:h-64 cf:w-full" })
    ] });
  const A = r.form?.schema.steps ?? [], ae = A.filter((n) => r.visited.includes(n.id) && Object.prototype.hasOwnProperty.call(r.answers, n.key)), z = Te(r.meta), U = r.notes.filter((n) => n.kind === "note");
  return /* @__PURE__ */ e.jsxs("div", { className: "chatflow-page cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(E.Head, { title: _ }),
    h,
    /* @__PURE__ */ e.jsx(
      t.PageHeader,
      {
        title: _,
        description: [
          T(r.createdAt),
          r.durationMs > 0 && y(s("Took %s"), pe(r.durationMs)),
          r.progress < 100 && y(s("%s answered"), ge(r.progress))
        ].filter(Boolean).join(" · "),
        back: { href: j, label: s("Submissions") },
        menu: [
          { label: s("Print"), icon: /* @__PURE__ */ e.jsx(we, {}), onSelect: () => window.print() },
          { label: s("Copy response ID"), icon: /* @__PURE__ */ e.jsx(de, {}), onSelect: () => {
            te(r.uuid, s("Response ID copied."));
          } },
          ...l && r.status === "completed" ? [{ label: s("Resend emails"), icon: /* @__PURE__ */ e.jsx(be, {}), onSelect: se }] : [],
          ...R(i, "delete_submissions") && r.status !== "trash" ? [{ label: s("Move to trash"), icon: /* @__PURE__ */ e.jsx(je, {}), destructive: !0, onSelect: F }] : []
        ],
        actions: l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", disabled: o, onClick: () => {
            $({ isRead: !r.isRead });
          }, children: r.isRead ? s("Mark unread") : s("Mark read") }),
          /* @__PURE__ */ e.jsxs(t.Button, { variant: "outline", disabled: o, "aria-pressed": r.isStarred, onClick: () => {
            $({ isStarred: !r.isStarred });
          }, children: [
            /* @__PURE__ */ e.jsx(ue, { className: r.isStarred ? "cf:fill-current cf:text-amber-500" : void 0 }),
            " ",
            r.isStarred ? s("Starred") : s("Star")
          ] })
        ] }),
        children: /* @__PURE__ */ e.jsx(t.Badge, { variant: fe(r.status), children: L(r.status) })
      }
    ),
    !r.form && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("The form as it was when this was answered is no longer available; the answers have no questions beside them.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_20rem]", children: [
      /* @__PURE__ */ e.jsxs(t.Tabs, { ...f, className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsxs(t.TabsList, { className: "cf:h-auto! cf:flex-wrap cf:justify-start! cf:gap-y-1 cf:*:min-h-8", children: [
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "answers", children: s("Answers") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "conversation", children: s("Conversation") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "details", children: s("Details") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "activity", children: s("Emails") })
        ] }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "answers", children: /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsxs("dl", { className: "cf:divide-y cf:divide-border", children: [
          (r.form ? ae.map((n) => [n.id, n.label || n.key, r.answers[n.key], I(n)]) : Object.entries(r.answers).map(([n, m]) => [n, n, m, void 0])).map(([n, m, v, D]) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1 cf:py-3 cf:sm:grid-cols-[minmax(0,14rem)_1fr] cf:sm:gap-4", children: [
            /* @__PURE__ */ e.jsx("dt", { className: "cf:text-sm cf:text-muted-foreground", children: m }),
            /* @__PURE__ */ e.jsx("dd", { className: "cf:whitespace-pre-wrap cf:break-words", children: A.some((S) => S.id === n && S.type === "file_upload") ? ke(v).map((S) => /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", disabled: o, onClick: async () => {
              u(!0);
              try {
                await Se(d, S);
              } catch (re) {
                t.toast.error(C(re));
              } finally {
                u(!1);
              }
            }, children: s("Download attached file") }, S)) : W(v, V, D) || "—" })
          ] }, n)),
          !Object.keys(r.answers).length && /* @__PURE__ */ e.jsx("p", { className: "cf:py-3 cf:text-muted-foreground", children: s("No answers yet.") })
        ] }) }) }) }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "conversation", children: /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsx("ol", { className: "cf:flex cf:flex-col cf:gap-3", children: r.visited.map((n) => {
          const m = A.find((v) => v.id === n);
          return m ? /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-col cf:gap-2", children: [
            m.messages.map((v, D) => /* @__PURE__ */ e.jsx("p", { className: "cf:max-w-[80%] cf:self-start cf:rounded-lg cf:bg-muted cf:px-3 cf:py-2 cf:text-sm", children: ve(v, r.answers, r.meta) }, D)),
            Object.prototype.hasOwnProperty.call(r.answers, m.key) && /* @__PURE__ */ e.jsx("p", { className: "cf:max-w-[80%] cf:self-end cf:rounded-lg cf:bg-primary cf:px-3 cf:py-2 cf:text-sm cf:text-primary-foreground", children: m.type === "file_upload" ? s("File upload") : W(r.answers[m.key], V, I(m)) || s("Skipped") })
          ] }, n) : null;
        }) }) }) }) }),
        /* @__PURE__ */ e.jsxs(t.TabsContent, { value: "details", className: "cf:flex cf:flex-col cf:gap-6", children: [
          /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
            /* @__PURE__ */ e.jsx(Y, { title: s("Visitor"), children: z.length ? /* @__PURE__ */ e.jsx("dl", { className: "cf:divide-y cf:divide-border cf:text-sm", children: z.map(({ label: n, value: m }) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1 cf:py-2 cf:sm:grid-cols-[minmax(0,12rem)_1fr] cf:sm:gap-4", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "cf:text-muted-foreground", children: n }),
              /* @__PURE__ */ e.jsx("dd", { className: "cf:whitespace-pre-wrap cf:break-words cf:min-w-0", children: m })
            ] }, n)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("Nothing was stored: tracking details are off for this form, or the visitor’s browser asks not to be tracked or they did not consent.") }) }),
            /* @__PURE__ */ e.jsx(Y, { title: s("Consent"), children: /* @__PURE__ */ e.jsx(_e, { entries: r.consent }) })
          ] }) }),
          /* @__PURE__ */ e.jsx(t.CollapsibleCard, { title: s("For developers"), defaultOpen: !1, children: /* @__PURE__ */ e.jsxs("dl", { className: "cf:grid cf:grid-cols-[auto_1fr] cf:gap-x-4 cf:gap-y-1 cf:overflow-x-auto cf:text-sm", children: [
            /* @__PURE__ */ e.jsx(M, { label: s("Response ID"), value: r.uuid }),
            /* @__PURE__ */ e.jsx(M, { label: s("Form version"), value: String(r.formVersion) }),
            A.filter((n) => n.key).map((n) => /* @__PURE__ */ e.jsx(M, { label: y(s("Key of “%s”"), n.label || n.key), value: n.key }, n.id))
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "activity", className: "cf:flex cf:flex-col cf:gap-6", children: /* @__PURE__ */ e.jsx($e, { api: d, id: a, subjects: r.form?.emailSubjects, canRetry: l }) })
      ] }),
      /* @__PURE__ */ e.jsxs("aside", { className: "cf:flex cf:flex-col cf:gap-6", children: [
        l && /* @__PURE__ */ e.jsxs(t.Card, { children: [
          /* @__PURE__ */ e.jsx(t.CardHeader, { children: /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Status") }) }),
          /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsxs(t.Select, { value: r.status, onValueChange: (n) => ee(n), disabled: o, children: [
            /* @__PURE__ */ e.jsx(t.SelectTrigger, { "aria-label": s("Status"), children: /* @__PURE__ */ e.jsx(t.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(t.SelectContent, { children: me.filter((n) => n !== "trash" || n === r.status || R(i, "delete_submissions")).map((n) => /* @__PURE__ */ e.jsx(t.SelectItem, { value: n, children: L(n) }, n)) })
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs(t.Card, { children: [
          /* @__PURE__ */ e.jsx(t.CardHeader, { children: /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Notes") }) }),
          /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
            U.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-3", children: U.map((n) => /* @__PURE__ */ e.jsxs("li", { className: "cf:text-sm", children: [
              /* @__PURE__ */ e.jsx("p", { className: "cf:whitespace-pre-wrap", children: n.message }),
              /* @__PURE__ */ e.jsx("time", { className: "cf:text-xs cf:text-muted-foreground", dateTime: n.createdAt, children: T(n.createdAt) })
            ] }, n.id)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("No notes yet.") }),
            l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(t.Label, { htmlFor: "cf-note", children: s("Add a private note") }),
                /* @__PURE__ */ e.jsx(t.Textarea, { id: "cf-note", value: N, rows: 3, onChange: (n) => k(n.target.value) })
              ] }),
              /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", disabled: o || !N.trim(), onClick: async () => {
                await $({ note: N }, s("Note added.")) && k("");
              }, children: s("Add note") })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function Y({ title: a, children: i }) {
  return /* @__PURE__ */ e.jsxs("section", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsx("h3", { className: "cf:text-sm cf:font-medium", children: a }),
    i
  ] });
}
function M({ label: a, value: i }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:contents", children: [
    /* @__PURE__ */ e.jsx("dt", { className: "cf:text-muted-foreground", children: a }),
    /* @__PURE__ */ e.jsx("dd", { className: "cf:font-mono", children: i })
  ] });
}
function _e({ entries: a }) {
  const i = Array.isArray(a) ? a : [];
  return i.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-3 cf:text-sm", children: i.map((f, d) => /* @__PURE__ */ e.jsxs("li", { children: [
    /* @__PURE__ */ e.jsx("p", { className: "cf:whitespace-pre-wrap", children: f.text }),
    /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: y(s("Agreed on %s"), T(f.acceptedAt)) })
  ] }, d)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("The visitor was not asked for consent, or did not give it.") });
}
function $e({ api: a, id: i, subjects: f, canRetry: d }) {
  const [c, h] = b.useState(null), [r, x] = b.useState(1), [p, g] = b.useState(!1), o = b.useRef(0), u = b.useCallback((l) => {
    const w = ++o.current;
    return g(!0), a.request(`admin/submissions/${i}/activity?page=${l}&perPage=50`).then((j) => {
      w === o.current && (h(j), x(j.page));
    }).catch((j) => w === o.current && t.toast.error(C(j))).finally(() => w === o.current && g(!1));
  }, [a, i]);
  b.useEffect(() => {
    u(1);
  }, [u]);
  const N = async (l) => {
    try {
      await a.request(`admin/submissions/${i}/retry`, "POST", { deliveryId: l }), t.toast.success(s("The email is on its way.")), await u(r);
    } catch (w) {
      t.toast.error(C(w));
    }
  }, k = !!(c && (c.items.length >= c.perPage || c.deliveries.length >= c.perPage));
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(t.Card, { children: [
      /* @__PURE__ */ e.jsxs(t.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Email deliveries") }),
        /* @__PURE__ */ e.jsxs(t.Button, { variant: "ghost", size: "sm", disabled: p, onClick: () => {
          u(r);
        }, children: [
          /* @__PURE__ */ e.jsx(ye, {}),
          " ",
          s("Refresh")
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        c && !c.deliveries.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("No emails for this submission.") }),
        c && c.deliveries.length > 0 && /* @__PURE__ */ e.jsxs(t.Table, { className: "sunrice-resource-table", role: "table", children: [
          /* @__PURE__ */ e.jsx(t.TableHeader, { role: "rowgroup", children: /* @__PURE__ */ e.jsxs(t.TableRow, { role: "row", children: [
            /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", children: s("Email") }),
            /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", children: s("Status") }),
            /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", children: s("Attempts") }),
            /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", children: s("Date") }),
            d && /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", className: "cf:w-px", children: /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: s("Actions") }) })
          ] }) }),
          /* @__PURE__ */ e.jsx(t.TableBody, { role: "rowgroup", children: c.deliveries.map((l) => {
            const w = Ce(l), j = Q(l.last_error);
            return /* @__PURE__ */ e.jsxs(t.TableRow, { role: "row", children: [
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "title", children: /* @__PURE__ */ e.jsx("div", { className: "cf:max-w-80 cf:whitespace-normal", children: X(l, f) }) }),
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "field", "data-label": s("Status"), children: /* @__PURE__ */ e.jsxs("div", { children: [
                /* @__PURE__ */ e.jsx(t.Badge, { variant: w.tone, children: w.label }),
                j && /* @__PURE__ */ e.jsx("p", { className: "cf:mt-1 cf:text-xs cf:whitespace-normal cf:text-muted-foreground", children: j })
              ] }) }),
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "field", "data-label": s("Attempts"), className: "cf:tabular-nums", children: l.attempts }),
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "field", "data-label": s("Date"), className: "cf:whitespace-nowrap", children: T(l.created_at) }),
              d && /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "trash-actions", children: /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: p || !xe(l), onClick: () => {
                N(l.id);
              }, children: l.status === "sent" ? s("Send again") : s("Try again") }) })
            ] }, l.id);
          }) })
        ] }),
        c && c.items.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: c.items.map((l) => /* @__PURE__ */ e.jsxs("li", { children: [
          /* @__PURE__ */ e.jsx("time", { className: "cf:text-muted-foreground", dateTime: l.created_at, children: T(l.created_at) }),
          " · ",
          Ne(l.body, c.deliveries, f)
        ] }, l.id)) }),
        (r > 1 || k) && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: p || r <= 1, onClick: () => {
            u(r - 1);
          }, children: s("Previous page") }),
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: p || !k, onClick: () => {
            u(r + 1);
          }, children: s("Next page") })
        ] })
      ] })
    ] }),
    c && c.deliveries.length > 0 && /* @__PURE__ */ e.jsx(t.CollapsibleCard, { title: s("For developers"), defaultOpen: !1, children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:overflow-x-auto cf:font-mono cf:text-sm cf:whitespace-nowrap", children: c.deliveries.map((l) => /* @__PURE__ */ e.jsx("li", { children: ["#" + l.id, l.channel, l.destination_id, l.status, l.last_error].filter(Boolean).join(" · ") }, l.id)) }) })
  ] });
}
export {
  De as default
};
