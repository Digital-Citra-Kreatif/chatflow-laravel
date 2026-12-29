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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-DV9rYOrS.js","./formIO-CjumAIT5.js","./useConfirm-BnAilIGn.js","./format-DHD1osoS.js","./rotate-ccw-DJExExvU.js","./search-BoLSJsLz.js","./trash-DC2z1rPg.js"]), import("./Index-B_Y0BW_g.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-DV9rYOrS.js","./formIO-CjumAIT5.js","./model-DKKdAw5w.js"]), import("./Create-D47GqpdG.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-DV9rYOrS.js","./model-DKKdAw5w.js","./trash-DC2z1rPg.js","./rotate-ccw-DJExExvU.js","./value-i7Ki9Xpp.js","./download-_M9Po1DE.js","./useConfirm-BnAilIGn.js"]), import("./Index-YYpBxLTi.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-DV9rYOrS.js","./model-DkoW_02Z.js","./download-_M9Po1DE.js","./useConfirm-BnAilIGn.js","./format-DHD1osoS.js","./search-BoLSJsLz.js"]), import("./Index-XCjvuWnj.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-DV9rYOrS.js","./value-i7Ki9Xpp.js","./model-DkoW_02Z.js","./useConfirm-BnAilIGn.js","./format-DHD1osoS.js","./trash-DC2z1rPg.js"]), import("./Show-DECS2wlL.js"))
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
