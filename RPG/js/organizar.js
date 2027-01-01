// Ficha: modo "Organizar ficha". Arraste as caixas (pelo puxador ⠿) para
// reordenar dentro da coluna ou levar para outra coluna da mesma página.
// O arranjo fica salvo neste navegador ("ficha-<id>-layout"). Um arranjo
// gravado no site (window.PERSONAGEM.layoutPadrao) vale quando não há um salvo.
(function () {
  "use strict";
  const ID = window.FICHA_ID || (window.PERSONAGEM && window.PERSONAGEM.id);
  if (!ID) return;
  const KEY = "ficha-" + ID + "-layout";
  const ready = f => document.readyState !== "loading" ? f() : document.addEventListener("DOMContentLoaded", f);

  // Colunas que recebem caixas, por página
  const COLS = [
    [".colA", "p1-a"], [".colB", "p1-b"], [".colR", "p1-r"],
    [".p2head", "p2-topo"], [".p2body > div:not(.b)", "p2-dir"],
    ["section.page:nth-of-type(3) .duo > div:first-child", "p3-esq"],
    ["section.page:nth-of-type(3) .figcol", "p3-esq"]
  ];
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  let cols = [], boxes = [];

  function chaveCaixa(b, usadas) {
    let k = b.id || norm((b.querySelector(".t") || {}).textContent) || (b.className.split(" ").find(c => c !== "b" && c !== "txt") || "caixa");
    let k2 = k, n = 2; while (usadas.has(k2)) k2 = k + "-" + n++;
    usadas.add(k2); return k2;
  }
  function mapear() {
    cols = []; const vistas = new Set();
    COLS.forEach(([sel, k]) => { const el = document.querySelector(sel); if (el && !vistas.has(el) && !cols.some(c => c.k === k)) { vistas.add(el); el.dataset.orgCol = k; cols.push({ k, el }); } });
    // Caixas: filhas diretas das colunas, mais Equipamentos e Traços (que ficam soltas na grade da página 1)
    const lista = [];
    cols.forEach(c => Array.from(c.el.children).forEach(ch => { if (ch.matches(".b,.duo") && !ch.matches(".org-fixa")) lista.push(ch); }));
    document.querySelectorAll(".body > .equip, .body > .spec").forEach(b => lista.push(b));
    const usadas = new Set();
    boxes = lista.map(b => { if (!b.dataset.orgK) b.dataset.orgK = chaveCaixa(b, usadas); else usadas.add(b.dataset.orgK); return b; });
  }
  const porK = k => boxes.find(b => b.dataset.orgK === k);
  const soltar = (b, col) => { b.classList.toggle("org-livre", !!col && (b.matches(".equip,.spec"))); };

  function aplicar(L) {
    if (!L) return;
    Object.keys(L).forEach(ck => {
      const c = cols.find(x => x.k === ck); if (!c) return;
      L[ck].forEach(k => { const b = porK(k); if (b) { c.el.appendChild(b); soltar(b, c); } });
    });
  }
  function ler() {
    const L = {};
    cols.forEach(c => { L[c.k] = Array.from(c.el.children).filter(ch => ch.dataset.orgK).map(ch => ch.dataset.orgK); });
    return L;
  }
  const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(ler())); } catch (e) {} };

  ready(() => {
    mapear();
    // Posição original, para "Voltar ao padrão"
    let salvo = null; try { salvo = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    const padrao = window.PERSONAGEM && window.PERSONAGEM.layoutPadrao;
    aplicar(salvo || padrao);

    const st = document.createElement("style");
    st.textContent = `
.org-on [data-org-col]{outline:2px dashed #b7862a;outline-offset:4px;min-height:60px;border-radius:4px}
.org-on [data-org-k]{position:relative;cursor:default}
.org-h{display:none}
.org-on .org-h{display:flex;align-items:center;justify-content:center;gap:4px;position:absolute;top:-6px;right:-6px;z-index:5;min-width:34px;height:28px;padding:0 8px;border-radius:14px;background:#4b3420;color:#f7efdc;font:700 13px Barlow,sans-serif;cursor:grab;touch-action:none;box-shadow:0 1px 4px rgba(0,0,0,.35);user-select:none}
.org-on .org-h:active{cursor:grabbing}
.org-ph{border:2px dashed #b7862a;border-radius:6px;background:rgba(183,134,42,.12);margin:0}
.org-drag{position:fixed !important;z-index:200;pointer-events:none;opacity:.88;box-shadow:0 10px 28px rgba(0,0,0,.45) !important;margin:0 !important}
.org-livre{grid-column:auto !important;grid-row:auto !important}
.org-barra{display:none;position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:150;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;background:#2f241a;color:#f1e6cc;border:1.5px solid #b7862a;border-radius:12px;padding:8px 12px;box-shadow:0 6px 20px rgba(0,0,0,.5);font:14px Barlow,sans-serif;max-width:calc(100vw - 24px)}
.org-on .org-barra{display:flex}
.org-barra button{font:600 14px Barlow,sans-serif;border:1.5px solid #f1e6cc;border-radius:8px;background:#4b3420;color:#f7efdc;padding:6px 12px;cursor:pointer;min-height:36px}
.org-barra button.pri{background:#b7862a;border-color:#b7862a;color:#2f241a}
.org-barra .org-msg{font-size:13px}
.ficha-org{font:600 14px Barlow,system-ui,sans-serif;color:#f7efdc;background:#4b3420;border:1.5px solid #f1e6cc;border-radius:8px;padding:5px 12px;cursor:pointer}
@media print{.org-h,.org-barra,.ficha-org{display:none !important}[data-org-col]{outline:0 !important}}`;
    document.head.appendChild(st);

    boxes.forEach(b => { const h = document.createElement("span"); h.className = "org-h"; h.textContent = "⠿ mover"; h.setAttribute("aria-hidden", "true"); b.appendChild(h); });

    const barra = document.createElement("div");
    barra.className = "org-barra"; barra.setAttribute("role", "toolbar"); barra.setAttribute("aria-label", "Organizar ficha");
    barra.innerHTML = '<span class="org-msg">Arraste pelo ⠿ mover. Solte na coluna tracejada.</span><button type="button" data-a="copiar">Copiar arranjo</button><button type="button" data-a="padrao">Voltar ao padrão</button><button type="button" class="pri" data-a="ok">Concluir</button>';
    document.body.appendChild(barra);
    const msg = t => { barra.querySelector(".org-msg").textContent = t; };

    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "ficha-org"; btn.textContent = "🧩 Organizar ficha";
    btn.title = "Arrastar as caixas para outra posição ou coluna";
    const lk = document.querySelector(".ficha-links");
    if (lk) { const pr = lk.querySelector(".ficha-print"); lk.insertBefore(btn, pr || null); if (pr) pr.style.marginLeft = "6px"; btn.style.marginLeft = "auto"; }
    else { btn.style.cssText = "position:fixed;top:12px;right:12px;z-index:90"; document.body.appendChild(btn); }
    const liga = on => { document.body.classList.toggle("org-on", on); btn.textContent = on ? "🧩 Organizando…" : "🧩 Organizar ficha"; if (on) msg("Arraste pelo ⠿ mover. Solte na coluna tracejada."); };
    btn.addEventListener("click", () => liga(!document.body.classList.contains("org-on")));
    try { if (sessionStorage.getItem(KEY + "-aberto")) { sessionStorage.removeItem(KEY + "-aberto"); liga(true); msg("Arranjo padrão restaurado."); } } catch (e) {}

    barra.addEventListener("click", e => {
      const a = e.target.closest("button"); if (!a) return;
      if (a.dataset.a === "ok") { liga(false); return; }
      if (a.dataset.a === "padrao") {
        if (!confirm("Voltar as caixas para o arranjo padrão?")) return;
        try { localStorage.removeItem(KEY); sessionStorage.setItem(KEY + "-aberto", "1"); } catch (err) {}
        location.reload(); return;
      }
      if (a.dataset.a === "copiar") {
        const txt = "Arranjo da ficha " + ID + ": " + JSON.stringify(ler());
        const ok = () => msg("Copiado. Cole na conversa para eu gravar no site.");
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, () => { prompt("Copie o texto:", txt); });
        else prompt("Copie o texto:", txt);
      }
    });

    // Arrastar com o ponteiro (mouse, toque e caneta)
    let ar = null;
    const colDe = el => { const c = el && el.closest && el.closest("[data-org-col]"); return c && c.closest("section.page") ? c : null; };
    document.addEventListener("pointerdown", e => {
      const h = e.target.closest(".org-h"); if (!h || !document.body.classList.contains("org-on")) return;
      e.preventDefault();
      const b = h.parentNode, r = b.getBoundingClientRect();
      const ph = document.createElement("div"); ph.className = "org-ph"; ph.style.height = r.height + "px";
      b.parentNode.insertBefore(ph, b);
      ar = { b, ph, dx: e.clientX - r.left, dy: e.clientY - r.top, pagina: b.closest("section.page") };
      b.classList.add("org-drag"); b.style.width = r.width + "px"; b.style.left = r.left + "px"; b.style.top = r.top + "px";
      h.setPointerCapture && h.setPointerCapture(e.pointerId);
    });
    document.addEventListener("pointermove", e => {
      if (!ar) return;
      ar.b.style.left = (e.clientX - ar.dx) + "px"; ar.b.style.top = (e.clientY - ar.dy) + "px";
      const alvo = document.elementFromPoint(e.clientX, e.clientY);
      const col = colDe(alvo);
      if (col && col.closest("section.page") === ar.pagina) {
        const filhos = Array.from(col.children).filter(ch => ch !== ar.b && ch !== ar.ph && ch.dataset.orgK);
        const horiz = getComputedStyle(col).display === "grid" && getComputedStyle(col).gridTemplateColumns.split(" ").length > 1;
        let antes = null;
        for (const ch of filhos) { const r = ch.getBoundingClientRect(); if (horiz ? (e.clientY < r.bottom && e.clientX < r.left + r.width / 2) : e.clientY < r.top + r.height / 2) { antes = ch; break; } }
        if (antes) col.insertBefore(ar.ph, antes); else col.appendChild(ar.ph);
      }
      if (e.clientY < 60) scrollBy(0, -14); else if (e.clientY > innerHeight - 60) scrollBy(0, 14);
    });
    const fim = () => {
      if (!ar) return;
      const { b, ph } = ar; ar = null;
      b.classList.remove("org-drag"); b.style.width = b.style.left = b.style.top = "";
      ph.parentNode.insertBefore(b, ph); ph.remove();
      soltar(b, colDe(b.parentNode) ? true : null);
      salvar(); msg("Salvo neste navegador.");
    };
    document.addEventListener("pointerup", fim);
    document.addEventListener("pointercancel", fim);
  });
})();
