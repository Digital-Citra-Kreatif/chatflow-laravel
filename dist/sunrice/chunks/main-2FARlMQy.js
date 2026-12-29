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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-DumqqsQg.js","./formIO-B6vFJE_G.js","./useConfirm-CQuriLgd.js","./format-CnF1QBNI.js","./rotate-ccw-Bws-9zxc.js","./search-gmBV2dAH.js","./trash-BBHTPPqe.js"]), import("./Index-CNXIbW_s.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-DumqqsQg.js","./formIO-B6vFJE_G.js","./model-MxCXPUjV.js"]), import("./Create-BmgaaIFB.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-DumqqsQg.js","./model-MxCXPUjV.js","./value-C_2Cl4mz.js","./trash-BBHTPPqe.js","./rotate-ccw-Bws-9zxc.js","./download-DtFe1XLU.js","./useConfirm-CQuriLgd.js"]), import("./Index-C58cOHE7.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-DumqqsQg.js","./model-tPz1O4KV.js","./download-DtFe1XLU.js","./useConfirm-CQuriLgd.js","./format-CnF1QBNI.js","./search-gmBV2dAH.js"]), import("./Index-DsFwbKiU.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-DumqqsQg.js","./value-C_2Cl4mz.js","./model-tPz1O4KV.js","./useConfirm-CQuriLgd.js","./format-CnF1QBNI.js","./trash-BBHTPPqe.js"]), import("./Show-CHTWndFP.js"))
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
