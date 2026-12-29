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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-DOum49Rv.js","./formIO-Bk_E4MPY.js","./useConfirm-pMZfTDaA.js","./format-CBILUsRw.js","./rotate-ccw-Qjo8hS3X.js","./search-DzeNM_OD.js","./trash-DM-Tyk8q.js"]), import("./Index-oFsJzc4i.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-DOum49Rv.js","./formIO-Bk_E4MPY.js","./model-DBfMAeGK.js"]), import("./Create-CVTCWicj.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-DOum49Rv.js","./model-DBfMAeGK.js","./value-XguYlwBH.js","./trash-DM-Tyk8q.js","./rotate-ccw-Qjo8hS3X.js","./download-BQjPf1-u.js","./useConfirm-pMZfTDaA.js"]), import("./Index-CVQBWA--.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-DOum49Rv.js","./model-BSU_EYYI.js","./download-BQjPf1-u.js","./useConfirm-pMZfTDaA.js","./format-CBILUsRw.js","./search-DzeNM_OD.js"]), import("./Index-ioOohgvV.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-DOum49Rv.js","./value-XguYlwBH.js","./model-BSU_EYYI.js","./useConfirm-pMZfTDaA.js","./format-CBILUsRw.js","./trash-DM-Tyk8q.js"]), import("./Show-v3aBC_4V.js"))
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
