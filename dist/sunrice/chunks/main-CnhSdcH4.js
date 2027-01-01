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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-CVDvYub3.js","./formIO-nIgDcVvB.js","./format-Di19Uutk.js","./plus-CAZ4F6d2.js","./trash-Co2_aaDb.js","./rotate-ccw-j00ML3g4.js"]), import("./Index-DZP5o5g1.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-CVDvYub3.js","./formIO-nIgDcVvB.js","./model-CVOJkZIt.js","./format-Di19Uutk.js"]), import("./Create-T4yqJ9NU.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-CVDvYub3.js","./trash-Co2_aaDb.js","./plus-CAZ4F6d2.js","./model-CVOJkZIt.js","./value-CpyiL3gE.js","./rotate-ccw-j00ML3g4.js","./download-1UXYCnO-.js"]), import("./Index-Cai5FAA2.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-CVDvYub3.js","./status-BRpJIgJh.js","./download-1UXYCnO-.js","./format-Di19Uutk.js","./trash-Co2_aaDb.js","./rotate-ccw-j00ML3g4.js"]), import("./Index-CjzDQkIL.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-CVDvYub3.js","./value-CpyiL3gE.js","./status-BRpJIgJh.js","./format-Di19Uutk.js","./trash-Co2_aaDb.js"]), import("./Show-W7M3Shwo.js"))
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
