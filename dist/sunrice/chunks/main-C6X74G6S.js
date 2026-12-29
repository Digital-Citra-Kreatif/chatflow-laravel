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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-Cfq3-zGj.js","./formIO-CBKY8_cs.js","./useConfirm-DWujOC5y.js","./format-BwGXooM6.js","./rotate-ccw-Bj6gSHsu.js","./search-Cv9ms7dj.js","./trash-Cz8y7a4F.js"]), import("./Index-DvDlnFdF.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-Cfq3-zGj.js","./formIO-CBKY8_cs.js","./model-DCNJ6a9O.js"]), import("./Create-DTZhb6sd.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-Cfq3-zGj.js","./model-DCNJ6a9O.js","./value-H2CVHXSh.js","./trash-Cz8y7a4F.js","./rotate-ccw-Bj6gSHsu.js","./download-3L4SruJV.js","./useConfirm-DWujOC5y.js"]), import("./Index-CQfzarNe.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-Cfq3-zGj.js","./model-B-5jxgqs.js","./download-3L4SruJV.js","./useConfirm-DWujOC5y.js","./format-BwGXooM6.js","./search-Cv9ms7dj.js"]), import("./Index-BvUGZfld.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-Cfq3-zGj.js","./value-H2CVHXSh.js","./model-B-5jxgqs.js","./useConfirm-DWujOC5y.js","./format-BwGXooM6.js","./trash-Cz8y7a4F.js"]), import("./Show-Ce359AM2.js"))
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
