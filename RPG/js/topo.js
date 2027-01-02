// Botão fixo para voltar ao menu principal (RPG/index.html) em todas as subpáginas.
(function () {
  "use strict";
  // Links de cada ficha (caminhos a partir de RPG/). Personagem novo: acrescente aqui.
  const LINKS = {
    ebenus: [["Prelúdio", "personagens/ebenus/preludio.html"], ["Grimório", "grimorios/ebenus.html"], ["Notas", "personagens/ebenus/notas-da-ficha.html"], ["Forma Selvagem", "personagens/ebenus/forma-selvagem.html"], ["Evolução", "evolucao/ebenus.html"], ["Compras e itens mágicos", "compras/ebenus.html"], ["Campanha Eldravar", "campanhas/eldravar/"]],
    sunniva: [["Prelúdio", "personagens/sunniva/preludio.html"], ["Grimório", "grimorios/sunniva.html"], ["Notas", "personagens/sunniva/notas-da-ficha.html"], ["Campanha Eldravar", "campanhas/eldravar/"]],
    caelen: [["Grimório (livro de magias)", "grimorios/caelen.html"]],
    snaga: [["Prelúdio", "personagens/snaga/preludio.html"], ["Notas", "personagens/snaga/notas-da-ficha.html"], ["Diário de Gliese", "diario/gliese.html"], ["Campanha Gliese", "campanhas/gliese/"]],
    vazraka: [["Prelúdio", "personagens/vazraka/preludio.html"], ["Notas", "personagens/vazraka/notas-da-ficha.html"], ["Diário de Gliese", "diario/gliese.html"], ["Campanha Gliese", "campanhas/gliese/"]]
  };
  // A que campanha pertence cada página de diário e de personagem.
  const CAMP = { "diario/gliese": ["Gliese", "gliese"], "diario/campanha": ["Eldravar", "eldravar"],
    snaga: ["Gliese", "gliese"], vazraka: ["Gliese", "gliese"], ebenus: ["Eldravar", "eldravar"], sunniva: ["Eldravar", "eldravar"] };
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
    let campK = null;
    const md = /\/RPG\/diario\/([a-z0-9-]+)\.(?:html|md)$/.exec(p); if (md) campK = CAMP["diario/" + md[1]];
    const mp = /\/RPG\/personagens\/([a-z0-9-]+)\//.exec(p); if (mp) campK = CAMP[mp[1]];
    const camp = campK ? `<a href="${p.slice(0, i)}/RPG/campanhas/${campK[1]}/${location.protocol === "file:" ? "index.html" : ""}">${campK[0]}</a>` : "";
    nav.innerHTML = `<a href="${home}">⌂ Menu principal</a>${camp}`;
    document.body.appendChild(nav);

    // Nas fichas: faixa com links diretos para as páginas do personagem.
    const mf = /\/RPG\/fichas\/([a-z0-9-]+)\//.exec(p);
    const L = mf && LINKS[mf[1]];
    if (L) {
      const raiz = p.slice(0, i) + "/RPG/", fx = location.protocol === "file:";
      const url = u => raiz + (fx && u.endsWith("/") ? u + "index.html" : u);
      const st2 = document.createElement("style");
      st2.textContent = ".ficha-links{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 14px}" +
        ".ficha-links b{font:700 13px 'Barlow Condensed',Barlow,sans-serif;text-transform:uppercase;letter-spacing:.04em;color:#f1e6cc;margin-right:4px}" +
        ".ficha-links a{font:600 14px Barlow,system-ui,sans-serif;text-decoration:none;color:#3a2716;background:#f7efdc;border:1.5px solid #6e4f33;border-radius:8px;padding:5px 12px}" +
        ".ficha-links .ficha-print{margin-left:auto;font:600 14px Barlow,system-ui,sans-serif;color:#f7efdc;background:#4b3420;border:1.5px solid #f1e6cc;border-radius:8px;padding:5px 12px;cursor:pointer}.ficha-links .ficha-print:hover{background:#6e4f33}" +
        ".ficha-links a:hover{background:#4b3420;color:#f7efdc}.ficha-links a:focus-visible{outline:2px solid #1f5f8b;outline-offset:2px}@media print{.ficha-links{display:none}}";
      document.head.appendChild(st2);
      const bar = document.createElement("nav");
      bar.className = "ficha-links"; bar.setAttribute("aria-label", "Páginas do personagem");
      bar.innerHTML = "<b>Páginas do personagem</b>" + L.map(([n, u]) => `<a href="${url(u)}">${n}</a>`).join("") +
        '<button type="button" class="ficha-print" title="Imprime só a ficha, sem painéis de PV, simulador, histórico e botões">🖨 Imprimir ficha</button>';
      bar.querySelector(".ficha-print").addEventListener("click", () => window.print());
      const w = document.querySelector(".wrap") || document.body;
      w.insertBefore(bar, w.firstChild);
    }
  });
})();
