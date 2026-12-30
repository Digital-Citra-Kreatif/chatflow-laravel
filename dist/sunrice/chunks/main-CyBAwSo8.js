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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-KgTbZiw3.js","./formIO-D392OaPs.js","./useConfirm-Cw-0rUn2.js","./format-BPXVD5zS.js","./rotate-ccw-CwjblQH4.js","./search-6Dv_376N.js","./trash-D8x2zPFD.js"]), import("./Index-CW-wQlyc.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-KgTbZiw3.js","./formIO-D392OaPs.js","./model-G-19uoRt.js"]), import("./Create-DVNYtnT3.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-KgTbZiw3.js","./model-G-19uoRt.js","./value-DVdoFkVR.js","./trash-D8x2zPFD.js","./rotate-ccw-CwjblQH4.js","./download-ncZ220oM.js","./useConfirm-Cw-0rUn2.js"]), import("./Index-DRl9KY6W.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-KgTbZiw3.js","./model-DljqAzRq.js","./download-ncZ220oM.js","./useConfirm-Cw-0rUn2.js","./format-BPXVD5zS.js","./search-6Dv_376N.js"]), import("./Index-ESraxSmR.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-KgTbZiw3.js","./value-DVdoFkVR.js","./model-DljqAzRq.js","./useConfirm-Cw-0rUn2.js","./format-BPXVD5zS.js","./trash-D8x2zPFD.js"]), import("./Show-v4mBAZhk.js"))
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
