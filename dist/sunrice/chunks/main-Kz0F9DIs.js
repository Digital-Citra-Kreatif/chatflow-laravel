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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-C0mmNLqG.js","./formIO-bju4hT34.js","./format-DlObkM1F.js","./plus-B5zfrDzT.js","./trash-B0y2jcuR.js","./rotate-ccw-D2s1d9K2.js"]), import("./Index-CJiMKPZz.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-C0mmNLqG.js","./formIO-bju4hT34.js","./model-D4uIGHJK.js","./format-DlObkM1F.js"]), import("./Create-BQ8P0MgZ.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-C0mmNLqG.js","./model-D4uIGHJK.js","./value-RdnuENuf.js","./trash-B0y2jcuR.js","./plus-B5zfrDzT.js","./rotate-ccw-D2s1d9K2.js","./download-mWYCxRGq.js"]), import("./Index-D0-nq7xi.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-C0mmNLqG.js","./status-DmYiSN-t.js","./download-mWYCxRGq.js","./format-DlObkM1F.js","./trash-B0y2jcuR.js","./rotate-ccw-D2s1d9K2.js"]), import("./Index-wDvJvHSa.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-C0mmNLqG.js","./value-RdnuENuf.js","./status-DmYiSN-t.js","./format-DlObkM1F.js","./trash-B0y2jcuR.js"]), import("./Show-Ck3zXSgt.js"))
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
