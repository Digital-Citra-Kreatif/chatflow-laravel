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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-N6zK0isY.js","./formIO-sK8xDKPH.js","./format-DVuK4nP2.js","./plus-QkbuTrb5.js","./trash-B5iz444y.js","./rotate-ccw-D2G7hRbX.js"]), import("./Index-CxYvibFr.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-N6zK0isY.js","./formIO-sK8xDKPH.js","./model-CNehYvge.js","./format-DVuK4nP2.js"]), import("./Create-DTcCPWq7.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-N6zK0isY.js","./trash-B5iz444y.js","./plus-QkbuTrb5.js","./model-CNehYvge.js","./value-BIR_Rf4G.js","./rotate-ccw-D2G7hRbX.js","./download-BYYst1Lt.js"]), import("./Index-r5ONm78g.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-N6zK0isY.js","./status-BFlAQDwv.js","./download-BYYst1Lt.js","./format-DVuK4nP2.js","./trash-B5iz444y.js","./rotate-ccw-D2G7hRbX.js"]), import("./Index-DXBBsVqq.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-N6zK0isY.js","./value-BIR_Rf4G.js","./status-BFlAQDwv.js","./format-DVuK4nP2.js","./trash-B5iz444y.js"]), import("./Show-BFHZ7T4L.js"))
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
