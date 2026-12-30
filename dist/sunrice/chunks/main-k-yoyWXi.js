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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-meE885o6.js","./formIO-BqhKEYFa.js","./format-BcGZBXWY.js","./plus-DcEALtRE.js","./trash-C1nUnqv0.js","./rotate-ccw-CP1ASKwS.js"]), import("./Index-COaV7fZS.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-meE885o6.js","./formIO-BqhKEYFa.js","./model-DcfV78rM.js","./format-BcGZBXWY.js"]), import("./Create-Bn6P6nqF.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-meE885o6.js","./model-DcfV78rM.js","./value-BM2-fUYq.js","./trash-C1nUnqv0.js","./plus-DcEALtRE.js","./rotate-ccw-CP1ASKwS.js","./download-Br6P8Kwh.js"]), import("./Index-C1LmdCST.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-meE885o6.js","./status-VNr9A87F.js","./download-Br6P8Kwh.js","./format-BcGZBXWY.js","./trash-C1nUnqv0.js","./rotate-ccw-CP1ASKwS.js"]), import("./Index-CmedYqfo.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-meE885o6.js","./value-BM2-fUYq.js","./status-VNr9A87F.js","./format-BcGZBXWY.js","./trash-C1nUnqv0.js"]), import("./Show-Ct90H4gN.js"))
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
