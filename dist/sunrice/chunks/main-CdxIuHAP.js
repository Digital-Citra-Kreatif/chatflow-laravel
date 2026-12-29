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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-vTKajMVn.js","./formIO-DCjQsObP.js","./useConfirm-DRpEQiWM.js","./format-0FIyi2YP.js","./rotate-ccw-CURf5mrk.js","./search-CPvorqLj.js","./trash-DQ8zWpC4.js"]), import("./Index-TdV6uQ2m.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-vTKajMVn.js","./formIO-DCjQsObP.js","./model-CoLZdFey.js"]), import("./Create-CtSFYF5z.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-vTKajMVn.js","./model-CoLZdFey.js","./value-Jx9nP9-X.js","./trash-DQ8zWpC4.js","./rotate-ccw-CURf5mrk.js","./download-DK-_OFDJ.js","./useConfirm-DRpEQiWM.js"]), import("./Index-nnMBlUmY.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-vTKajMVn.js","./model-ClS9FrPD.js","./download-DK-_OFDJ.js","./useConfirm-DRpEQiWM.js","./format-0FIyi2YP.js","./search-CPvorqLj.js"]), import("./Index-BPIAOXtf.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-vTKajMVn.js","./value-Jx9nP9-X.js","./model-ClS9FrPD.js","./useConfirm-DRpEQiWM.js","./format-0FIyi2YP.js","./trash-DQ8zWpC4.js"]), import("./Show-BcgQjuut.js"))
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
