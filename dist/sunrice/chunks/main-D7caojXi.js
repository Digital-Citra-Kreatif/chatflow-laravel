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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-BreMxfir.js","./formIO-ss-QavUK.js","./useConfirm-EqYRWEWn.js","./format-BU1pJJml.js","./rotate-ccw-BCsZbzrG.js","./search-BWjO7t_-.js","./trash-mhm3Ta76.js"]), import("./Index-DPXZ5RmU.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-BreMxfir.js","./formIO-ss-QavUK.js","./model-8FRMa0Ok.js"]), import("./Create-D7Jq1RvE.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-BreMxfir.js","./model-8FRMa0Ok.js","./value-Dpc1FRPU.js","./trash-mhm3Ta76.js","./rotate-ccw-BCsZbzrG.js","./download-xJeUyTbT.js","./useConfirm-EqYRWEWn.js"]), import("./Index-ClI4HCXR.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-BreMxfir.js","./model-LjXRuY2m.js","./download-xJeUyTbT.js","./useConfirm-EqYRWEWn.js","./format-BU1pJJml.js","./search-BWjO7t_-.js"]), import("./Index-CzfnHZvq.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-BreMxfir.js","./value-Dpc1FRPU.js","./model-LjXRuY2m.js","./useConfirm-EqYRWEWn.js","./format-BU1pJJml.js","./trash-mhm3Ta76.js"]), import("./Show-p32OcJXM.js"))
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
