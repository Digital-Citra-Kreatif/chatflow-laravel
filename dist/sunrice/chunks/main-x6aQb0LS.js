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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-n2g8Myts.js","./formIO-RWCgHURf.js","./useConfirm-CZ7ms299.js","./format-DG1-xBLQ.js","./rotate-ccw-BJnFg8Ty.js","./search-B0gnLxgk.js","./trash-BOvKW0NU.js"]), import("./Index-xk10aiGb.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-n2g8Myts.js","./formIO-RWCgHURf.js","./model-BOcndRHe.js"]), import("./Create-DdRQgRle.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-n2g8Myts.js","./model-BOcndRHe.js","./value-BNWuc89t.js","./trash-BOvKW0NU.js","./rotate-ccw-BJnFg8Ty.js","./download-D1uTjGsj.js","./useConfirm-CZ7ms299.js"]), import("./Index-C2216vC4.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-n2g8Myts.js","./model-Cjo6I0zi.js","./download-D1uTjGsj.js","./useConfirm-CZ7ms299.js","./format-DG1-xBLQ.js","./search-B0gnLxgk.js"]), import("./Index-D27dSbfb.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-n2g8Myts.js","./value-BNWuc89t.js","./model-Cjo6I0zi.js","./useConfirm-CZ7ms299.js","./format-DG1-xBLQ.js","./trash-BOvKW0NU.js"]), import("./Show-BV08ajIA.js"))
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
