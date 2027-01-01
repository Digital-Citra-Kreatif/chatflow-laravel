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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-DjdYiCu7.js","./formIO-VApYjiqA.js","./format-CAY7axTz.js","./plus-B5wtlQ6t.js","./trash-B36gsxtj.js","./rotate-ccw-CEKGV-Kr.js"]), import("./Index-BqC3-EyK.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-DjdYiCu7.js","./formIO-VApYjiqA.js","./model-B0h7DIhe.js","./format-CAY7axTz.js"]), import("./Create-DuQb2UAN.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-DjdYiCu7.js","./trash-B36gsxtj.js","./plus-B5wtlQ6t.js","./model-B0h7DIhe.js","./value-YlgiJdaa.js","./rotate-ccw-CEKGV-Kr.js","./download-pIM3dJhW.js"]), import("./Index-D57cK4x-.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-DjdYiCu7.js","./status-C0Xt2ovW.js","./download-pIM3dJhW.js","./format-CAY7axTz.js","./trash-B36gsxtj.js","./rotate-ccw-CEKGV-Kr.js"]), import("./Index-ETtA3Md3.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-DjdYiCu7.js","./value-YlgiJdaa.js","./status-C0Xt2ovW.js","./format-CAY7axTz.js","./trash-B36gsxtj.js"]), import("./Show-CW3fNHMp.js"))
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
