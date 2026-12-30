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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-DE4r5kZG.js","./formIO-BDqgwKyW.js","./format-6SpT_Q-a.js","./plus-PFWkia4-.js","./trash-D8jIcyLF.js","./rotate-ccw-DDJHzNAI.js"]), import("./Index-CtRzD3nF.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-DE4r5kZG.js","./formIO-BDqgwKyW.js","./model-BvbQJIx1.js","./format-6SpT_Q-a.js"]), import("./Create-DYbXhHld.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-DE4r5kZG.js","./model-BvbQJIx1.js","./value-DHegwGnj.js","./trash-D8jIcyLF.js","./plus-PFWkia4-.js","./rotate-ccw-DDJHzNAI.js","./download-Bg7m04IK.js"]), import("./Index-DL6WRzMp.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-DE4r5kZG.js","./status-CnlYLaED.js","./download-Bg7m04IK.js","./format-6SpT_Q-a.js","./trash-D8jIcyLF.js","./rotate-ccw-DDJHzNAI.js"]), import("./Index-1ttJbn_M.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-DE4r5kZG.js","./value-DHegwGnj.js","./status-CnlYLaED.js","./format-6SpT_Q-a.js","./trash-D8jIcyLF.js"]), import("./Show-_uSafXxo.js"))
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
