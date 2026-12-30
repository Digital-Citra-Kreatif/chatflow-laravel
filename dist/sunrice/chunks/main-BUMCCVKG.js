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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-uXHZIs8f.js","./formIO-BaXs6pWp.js","./format-gRfY2MdH.js","./plus-1E2ovpbU.js","./trash-Duu-8QdQ.js","./rotate-ccw-DzR8OEaH.js"]), import("./Index-dpeWocj9.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-uXHZIs8f.js","./formIO-BaXs6pWp.js","./model-DfQbv4S-.js","./format-gRfY2MdH.js"]), import("./Create-17zunwHv.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-uXHZIs8f.js","./model-DfQbv4S-.js","./value-BjoS49Fr.js","./trash-Duu-8QdQ.js","./plus-1E2ovpbU.js","./rotate-ccw-DzR8OEaH.js","./download-BRUVKHWi.js"]), import("./Index-Dk7gEzA-.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-uXHZIs8f.js","./status-BUD53-pf.js","./download-BRUVKHWi.js","./format-gRfY2MdH.js","./trash-Duu-8QdQ.js","./rotate-ccw-DzR8OEaH.js"]), import("./Index-Bhln-9g_.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-uXHZIs8f.js","./value-BjoS49Fr.js","./status-BUD53-pf.js","./format-gRfY2MdH.js","./trash-Duu-8QdQ.js"]), import("./Show-kanzvam2.js"))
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
