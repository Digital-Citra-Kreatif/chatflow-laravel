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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-Sb2ngYKS.js","./formIO-CV2EuZyh.js","./format-BFXcDY7b.js","./plus-DF96Dkh2.js","./trash-DsQWpywJ.js","./rotate-ccw-DFZ6VkNC.js"]), import("./Index-ucQ7ecd5.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-Sb2ngYKS.js","./formIO-CV2EuZyh.js","./model-lo3ydRAb.js","./format-BFXcDY7b.js"]), import("./Create-B5BTXKhV.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-Sb2ngYKS.js","./trash-DsQWpywJ.js","./plus-DF96Dkh2.js","./model-lo3ydRAb.js","./value-bE6IJ262.js","./rotate-ccw-DFZ6VkNC.js","./download-D5nC5rco.js"]), import("./Index-ZCulpjvW.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-Sb2ngYKS.js","./status-BhmV1J8b.js","./download-D5nC5rco.js","./format-BFXcDY7b.js","./trash-DsQWpywJ.js","./rotate-ccw-DFZ6VkNC.js"]), import("./Index-pCGFjQ1I.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-Sb2ngYKS.js","./value-bE6IJ262.js","./status-BhmV1J8b.js","./format-BFXcDY7b.js","./trash-DsQWpywJ.js"]), import("./Show-DG5FqRUT.js"))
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
