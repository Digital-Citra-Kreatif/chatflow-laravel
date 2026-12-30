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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-B4TbCOFW.js","./formIO-C08TvvIM.js","./useConfirm-kV3WYPuk.js","./format-DXoaW3hS.js","./rotate-ccw-BOuYAOPH.js","./search-fLFiu7is.js","./trash-BkBxTofk.js"]), import("./Index-B7n5-fMu.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-B4TbCOFW.js","./formIO-C08TvvIM.js","./model-Bcw3GQqv.js"]), import("./Create-BGhiOr1p.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-B4TbCOFW.js","./model-Bcw3GQqv.js","./value-BBH5ZtQO.js","./trash-BkBxTofk.js","./rotate-ccw-BOuYAOPH.js","./download-DJZqlfM8.js","./useConfirm-kV3WYPuk.js"]), import("./Index-lNYNPUPE.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-B4TbCOFW.js","./model-CsCkk6GL.js","./download-DJZqlfM8.js","./useConfirm-kV3WYPuk.js","./format-DXoaW3hS.js","./search-fLFiu7is.js"]), import("./Index-fL_XrGPl.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-B4TbCOFW.js","./value-BBH5ZtQO.js","./model-CsCkk6GL.js","./useConfirm-kV3WYPuk.js","./format-DXoaW3hS.js","./trash-BkBxTofk.js"]), import("./Show-CIFnkiL2.js"))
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
