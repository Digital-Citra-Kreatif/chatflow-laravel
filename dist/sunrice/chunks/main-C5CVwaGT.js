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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-AemMtOzo.js","./formIO-CnXdvHoY.js","./format-BGIouTKl.js","./plus-CBPWejZN.js","./trash-DqYx_49m.js","./rotate-ccw-4upEglzK.js"]), import("./Index-BccXwAYv.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-AemMtOzo.js","./formIO-CnXdvHoY.js","./model-CIx0JvBj.js","./format-BGIouTKl.js"]), import("./Create-DUAcnWw2.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-AemMtOzo.js","./model-CIx0JvBj.js","./value-BFqd6AAl.js","./trash-DqYx_49m.js","./plus-CBPWejZN.js","./rotate-ccw-4upEglzK.js","./download-BFuxquuR.js"]), import("./Index-BgEqPF86.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-AemMtOzo.js","./status-Cpfihaq6.js","./download-BFuxquuR.js","./format-BGIouTKl.js","./trash-DqYx_49m.js","./rotate-ccw-4upEglzK.js"]), import("./Index-CQSjk74A.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-AemMtOzo.js","./value-BFqd6AAl.js","./status-Cpfihaq6.js","./format-BGIouTKl.js","./trash-DqYx_49m.js"]), import("./Show-DiRlXLdZ.js"))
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
