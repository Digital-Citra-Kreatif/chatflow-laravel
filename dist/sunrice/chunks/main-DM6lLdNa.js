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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-oHyMR4Q9.js","./formIO-Ceqtlcrk.js","./format-BZTgNY_A.js","./plus-PTkXf-41.js","./trash-Dc3oKmeF.js","./rotate-ccw-DYbEHSzF.js"]), import("./Index-VBsQKlW5.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-oHyMR4Q9.js","./formIO-Ceqtlcrk.js","./model-BUHhl-AH.js","./format-BZTgNY_A.js"]), import("./Create-B7xiLuXe.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-oHyMR4Q9.js","./model-BUHhl-AH.js","./value-bgWDxQu9.js","./trash-Dc3oKmeF.js","./plus-PTkXf-41.js","./rotate-ccw-DYbEHSzF.js","./download-CjTrSUJZ.js"]), import("./Index-xM8PLbGG.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-oHyMR4Q9.js","./status-Cxwms8N5.js","./download-CjTrSUJZ.js","./format-BZTgNY_A.js","./trash-Dc3oKmeF.js","./rotate-ccw-DYbEHSzF.js"]), import("./Index-CkbBveKS.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-oHyMR4Q9.js","./value-bgWDxQu9.js","./status-Cxwms8N5.js","./format-BZTgNY_A.js","./trash-Dc3oKmeF.js"]), import("./Show-D94QJz1u.js"))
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
