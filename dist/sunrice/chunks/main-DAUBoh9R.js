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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-BII_qWgB.js","./formIO-Cr_ApStD.js","./useConfirm-B0O46H_Q.js","./format-DAVkWiBk.js","./rotate-ccw-CROOx51f.js","./search-BCblLJ0j.js","./trash-CrbiuUyC.js"]), import("./Index-BgfT5_Fh.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-BII_qWgB.js","./formIO-Cr_ApStD.js","./model-wGp2x96P.js"]), import("./Create-DkmGb_At.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-BII_qWgB.js","./model-wGp2x96P.js","./value-w_EJ9M43.js","./trash-CrbiuUyC.js","./rotate-ccw-CROOx51f.js","./download-Bjt7Mq9O.js","./useConfirm-B0O46H_Q.js"]), import("./Index-D2NWvNTY.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-BII_qWgB.js","./model-CFWoq7kS.js","./download-Bjt7Mq9O.js","./useConfirm-B0O46H_Q.js","./format-DAVkWiBk.js","./search-BCblLJ0j.js"]), import("./Index-BFN3CTOJ.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-BII_qWgB.js","./value-w_EJ9M43.js","./model-CFWoq7kS.js","./useConfirm-B0O46H_Q.js","./format-DAVkWiBk.js","./trash-CrbiuUyC.js"]), import("./Show-CYGpS6-T.js"))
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
