// Botão fixo para voltar ao menu principal (RPG/index.html) em todas as subpáginas.
(function () {
  "use strict";
  const ready = f => document.readyState !== "loading" ? f() : document.addEventListener("DOMContentLoaded", f);
  ready(() => {
    const p = location.pathname, i = p.indexOf("/RPG/");
    if (i < 0) return;
    const home = p.slice(0, i) + "/RPG/" + (location.protocol === "file:" ? "index.html" : "");
    const st = document.createElement("style");
    st.textContent = ".topo-menu{position:fixed;top:12px;left:12px;z-index:90;display:flex;gap:6px}" +
      ".topo-menu a{display:inline-flex;align-items:center;gap:5px;font:600 13px 'Barlow Condensed',Barlow,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.03em;text-decoration:none;color:#3a2716;background:#f7efdc;border:1.5px solid #6e4f33;border-radius:999px;padding:5px 12px;box-shadow:0 1px 4px rgba(60,35,10,.25);background-clip:border-box}" +
      ".topo-menu a:hover{background:#4b3420;border-color:#4b3420;color:#f7efdc}.topo-menu a:focus-visible{outline:2px solid #1f5f8b;outline-offset:2px}" +
      "body{padding-top:40px}@media print{.topo-menu{display:none}body{padding-top:0}}";
    document.head.appendChild(st);
    const nav = document.createElement("nav");
    nav.className = "topo-menu"; nav.setAttribute("aria-label", "Navegação");
    const camp = /\/RPG\/(diario|personagens)\//.test(p) ? `<a href="${p.slice(0, i)}/RPG/campanhas/eldravar/${location.protocol === "file:" ? "index.html" : ""}">Eldravar</a>` : "";
    nav.innerHTML = `<a href="${home}">⌂ Menu principal</a>${camp}`;
    document.body.appendChild(nav);
  });
})();
