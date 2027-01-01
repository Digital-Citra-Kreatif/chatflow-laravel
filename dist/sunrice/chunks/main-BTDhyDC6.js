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
    "ChatFlow/Forms/Index": () => (__sunricePreload(["./urls-CgN0d7qD.js","./formIO-BUpzBU86.js","./format-D5pcFWjZ.js","./plus-C650gkRz.js","./trash-Dnr4dGnZ.js","./rotate-ccw-Sq6sNH0q.js"]), import("./Index-CT9sG9Bv.js")),
    "ChatFlow/Forms/Create": () => (__sunricePreload(["./urls-CgN0d7qD.js","./formIO-BUpzBU86.js","./model-pJPY3iyU.js","./format-D5pcFWjZ.js"]), import("./Create-jfV4ii9R.js")),
    "ChatFlow/Builder": () => (__sunricePreload(["./urls-CgN0d7qD.js","./model-pJPY3iyU.js","./value-C92iKXIc.js","./trash-Dnr4dGnZ.js","./plus-C650gkRz.js","./rotate-ccw-Sq6sNH0q.js","./download-CZauZDFS.js"]), import("./Index-BZJyItxf.js")),
    "ChatFlow/Submissions/Index": () => (__sunricePreload(["./urls-CgN0d7qD.js","./status-9dYkE-1R.js","./download-CZauZDFS.js","./format-D5pcFWjZ.js","./trash-Dnr4dGnZ.js","./rotate-ccw-Sq6sNH0q.js"]), import("./Index-OBnveaRi.js")),
    "ChatFlow/Submissions/Show": () => (__sunricePreload(["./urls-CgN0d7qD.js","./value-C92iKXIc.js","./status-9dYkE-1R.js","./format-D5pcFWjZ.js","./trash-Dnr4dGnZ.js"]), import("./Show-DebNuh2E.js"))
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
