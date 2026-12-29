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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-DuaWvf77.js","./formIO-C8ouMXR7.js","./useConfirm-CRjwZ0Mh.js","./format-DgQsk7L2.js","./rotate-ccw-QfWkCryN.js","./search-DW9_dpC-.js","./trash-DH2-Lvej.js"]), import("./Index-DD7Vtt5H.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-DuaWvf77.js","./formIO-C8ouMXR7.js","./model-BlMzLuAj.js"]), import("./Create-7Fz-eSjK.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-DuaWvf77.js","./model-BlMzLuAj.js","./value-B2ediK2_.js","./trash-DH2-Lvej.js","./rotate-ccw-QfWkCryN.js","./download-CidUOUBF.js","./useConfirm-CRjwZ0Mh.js"]), import("./Index-EsrdVFcR.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-DuaWvf77.js","./model-Cz5HqimC.js","./download-CidUOUBF.js","./useConfirm-CRjwZ0Mh.js","./format-DgQsk7L2.js","./search-DW9_dpC-.js"]), import("./Index-Dx0SnCtC.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-DuaWvf77.js","./value-B2ediK2_.js","./model-Cz5HqimC.js","./useConfirm-CRjwZ0Mh.js","./format-DgQsk7L2.js","./trash-DH2-Lvej.js"]), import("./Show-Ckl9MRet.js"))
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
