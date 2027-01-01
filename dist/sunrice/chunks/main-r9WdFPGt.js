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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-QVWi-iX9.js","./formIO-DH5M_gfR.js","./format-CTxUVgi2.js","./plus-3mx9D3Ue.js","./trash-BilKrZQj.js","./rotate-ccw-BVTnFGYL.js"]), import("./Index-BRlzJAIS.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-QVWi-iX9.js","./formIO-DH5M_gfR.js","./model-BcKS147-.js","./format-CTxUVgi2.js"]), import("./Create-8r5V1DS0.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-QVWi-iX9.js","./trash-BilKrZQj.js","./plus-3mx9D3Ue.js","./model-BcKS147-.js","./value-NOb0PmVP.js","./rotate-ccw-BVTnFGYL.js","./download-Dp3snzsq.js"]), import("./Index-BxdXs6Ih.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-QVWi-iX9.js","./status-D6uVWZCj.js","./download-Dp3snzsq.js","./format-CTxUVgi2.js","./trash-BilKrZQj.js","./rotate-ccw-BVTnFGYL.js"]), import("./Index-D3k5TwKb.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-QVWi-iX9.js","./value-NOb0PmVP.js","./status-D6uVWZCj.js","./format-CTxUVgi2.js","./trash-BilKrZQj.js"]), import("./Show-BHANDFUL.js"))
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
