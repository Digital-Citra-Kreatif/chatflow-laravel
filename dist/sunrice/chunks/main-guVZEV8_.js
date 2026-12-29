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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-Cdu7ke4D.js","./formIO-BYPpKpXG.js","./useConfirm-B1zR4WPk.js","./format-PZfhNUrF.js","./rotate-ccw-DDNMuL0q.js","./search-B4f4-CQ1.js","./trash-BRfhYEA4.js"]), import("./Index-Dl4IWM5q.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-Cdu7ke4D.js","./formIO-BYPpKpXG.js","./model-s8PxKrpl.js"]), import("./Create-Dj5QzM8s.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-Cdu7ke4D.js","./model-s8PxKrpl.js","./value-BEwrfjWo.js","./trash-BRfhYEA4.js","./rotate-ccw-DDNMuL0q.js","./download-DKNc4kLj.js","./useConfirm-B1zR4WPk.js"]), import("./Index-UQKhewBE.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-Cdu7ke4D.js","./model-COC_eyOv.js","./download-DKNc4kLj.js","./useConfirm-B1zR4WPk.js","./format-PZfhNUrF.js","./search-B4f4-CQ1.js"]), import("./Index-C8TEqbFi.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-Cdu7ke4D.js","./value-BEwrfjWo.js","./model-COC_eyOv.js","./useConfirm-B1zR4WPk.js","./format-PZfhNUrF.js","./trash-BRfhYEA4.js"]), import("./Show-vlfB-XO8.js"))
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
