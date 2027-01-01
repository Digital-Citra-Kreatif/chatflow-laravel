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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-CUfOG-1f.js","./formIO-B6XUHznd.js","./format-Yc9e7oCo.js","./plus-D5sj3zhC.js","./trash-CQpbWN0w.js","./rotate-ccw-Dg9UjxkI.js"]), import("./Index-BwuPIMiZ.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-CUfOG-1f.js","./formIO-B6XUHznd.js","./model-C2yH9PcU.js","./format-Yc9e7oCo.js"]), import("./Create-B8r7hjCM.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-CUfOG-1f.js","./trash-CQpbWN0w.js","./plus-D5sj3zhC.js","./model-C2yH9PcU.js","./value-Dq652Q3n.js","./rotate-ccw-Dg9UjxkI.js","./download-i6Q6h3Tf.js"]), import("./Index-1gG0Oa45.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-CUfOG-1f.js","./status-BFrE47hr.js","./download-i6Q6h3Tf.js","./format-Yc9e7oCo.js","./trash-CQpbWN0w.js","./rotate-ccw-Dg9UjxkI.js"]), import("./Index-Bxz1HRiA.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-CUfOG-1f.js","./value-Dq652Q3n.js","./status-BFrE47hr.js","./format-Yc9e7oCo.js","./trash-CQpbWN0w.js"]), import("./Show-gpPJc6qL.js"))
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
