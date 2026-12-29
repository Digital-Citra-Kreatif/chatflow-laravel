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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-C59AIlpL.js","./formIO-CFr7dSe2.js","./useConfirm-CDIwXhww.js","./format-B830VR_R.js","./rotate-ccw-CjTQmhE7.js","./search-yc4pn2tN.js","./trash-CWqWsWoe.js"]), import("./Index-BrNbQGuZ.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-C59AIlpL.js","./formIO-CFr7dSe2.js","./model-YXkIpR6X.js"]), import("./Create-7vTQxd2A.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-C59AIlpL.js","./model-YXkIpR6X.js","./value-B3hzkYOV.js","./trash-CWqWsWoe.js","./rotate-ccw-CjTQmhE7.js","./download-C3x6Gisc.js","./useConfirm-CDIwXhww.js"]), import("./Index-Dvtu-gN8.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-C59AIlpL.js","./model-DMTAVPA5.js","./download-C3x6Gisc.js","./useConfirm-CDIwXhww.js","./format-B830VR_R.js","./search-yc4pn2tN.js"]), import("./Index-Bu7URPMe.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-C59AIlpL.js","./value-B3hzkYOV.js","./model-DMTAVPA5.js","./useConfirm-CDIwXhww.js","./format-B830VR_R.js","./trash-CWqWsWoe.js"]), import("./Show-BVLWcFRB.js"))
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
