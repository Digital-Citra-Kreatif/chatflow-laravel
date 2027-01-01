function t() {
  const n = globalThis.Sunrice;
  if (!n)
    throw new Error("[sunrice] This script runs outside the Sunrice admin panel (window.Sunrice is missing).");
  return n;
}
function o(n) {
  const i = t();
  if (i.version !== 3)
    throw new Error(`[sunrice] This plugin was built for admin runtime 3, but the panel runs ${i.version}. Rebuild it with a matching @imajiner/admin-sdk.`);
  for (const [r, e] of Object.entries(n.pages ?? {}))
    i.registerPage(r, e);
  for (const [r, e] of Object.entries(n.lazyPages ?? {}))
    i.registerPageLoader(r, e);
}
function s(n, i = {}) {
  return t().t(n, i);
}
function a(n = "") {
  return t().adminUrl(n);
}
o({
  lazyPages: {
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-CZGECuXm.js","./formIO-Cv-4Id1J.js","./format-DssiEouC.js","./plus-BlXGSRd4.js","./trash-BTMCqr9F.js","./rotate-ccw-CLkDk7nv.js"]), import("./Index-malP31O_.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-CZGECuXm.js","./formIO-Cv-4Id1J.js","./model-DlxEVJs9.js","./format-DssiEouC.js"]), import("./Create-CJMY15uF.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-CZGECuXm.js","./trash-BTMCqr9F.js","./plus-BlXGSRd4.js","./model-DlxEVJs9.js","./value-sEHgkXIj.js","./rotate-ccw-CLkDk7nv.js","./download-CVFGh_D5.js"]), import("./Index-DocCLe7w.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-CZGECuXm.js","./status-dqE7m_W0.js","./download-CVFGh_D5.js","./format-DssiEouC.js","./trash-BTMCqr9F.js","./rotate-ccw-CLkDk7nv.js"]), import("./Index-DeUzUetF.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-CZGECuXm.js","./value-sEHgkXIj.js","./status-dqE7m_W0.js","./format-DssiEouC.js","./trash-BTMCqr9F.js"]), import("./Show-c6Xb1sOK.js"))
  }
});
export {
  a,
  s as t
};

function __sunricePreload(files) {
    if (typeof document === 'undefined') return;
    for (const file of files) {
        const href = new URL(file, import.meta.url).href;
        if (document.querySelector('link[rel="modulepreload"][href="' + CSS.escape(href) + '"]')) continue;
        const link = document.createElement('link');
        link.rel = 'modulepreload';
        link.href = href;
        document.head.appendChild(link);
    }
}
