// Ficha: botão "Conjurar" de cada magia preparada. Abre um menu com os espaços
// livres do círculo da magia ou maiores, a opção de ritual (se a magia for ritual)
// e a conjuração grátis da Recuperação Natural (magias do terreno). Registra no
// histórico de espaços (js/ferramentas.js, window.FICHA_CONJ).
(function () {
  "use strict";
  const G = window.GRIMORIO, tb = document.getElementById("spells");
  if (!G || !tb) return;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const porNome = n => G.magias.find(m => m.nome === n);
  const menu = document.createElement("div");
  menu.className = "cj-menu"; menu.hidden = true; menu.setAttribute("role", "menu");
  document.body.appendChild(menu);
  let ancora = null, y0 = 0;

  function abrir(btn) {
    const F = window.FICHA_CONJ, m = porNome(btn.dataset.cj);
    if (!F || !m) return;
    const circ = parseInt(m.circulo, 10) || 1;
    const ops = [];
    F.espacos.forEach((n, i) => { if (i + 1 >= circ) { const l = F.livres(i); ops.push(`<button type="button" role="menuitem" data-como="espaco" data-c="${i}" ${l ? "" : "disabled"}>Espaço de ${i + 1}º <small>${l} de ${n} livres${i + 1 > circ ? " · círculo maior" : ""}</small></button>`); } });
    if (m.ritual) ops.push(`<button type="button" role="menuitem" data-como="ritual">Como ritual <small>+10 minutos, sem gastar espaço</small></button>`);
    if (/terreno/i.test(m.origem || "") && F.recNatMagiaLivre()) ops.push(`<button type="button" role="menuitem" data-como="recnat">Grátis pela Recuperação Natural <small>1 magia do círculo por descanso longo</small></button>`);
    const algum = F.espacos.some((n, i) => i + 1 >= circ && F.livres(i) > 0);
    menu.innerHTML = `<p class="cj-tit">${esc(m.nome)} <small>${esc(m.circulo)} círculo${m.conc ? " · Concentração" : ""}</small></p>${ops.join("")}${!algum && !m.ritual ? '<p class="cj-aviso">Sem espaços livres para esta magia. A Pérola do Poder ou a recuperação no descanso curto podem devolver um.</p>' : ""}<button type="button" class="cj-fechar" data-como="fechar">Cancelar</button>`;
    menu.dataset.m = m.nome; ancora = btn; menu.hidden = false; y0 = scrollY;
    const r = btn.getBoundingClientRect(), w = menu.offsetWidth, h = menu.offsetHeight;
    let x = Math.min(r.right - w, innerWidth - w - 8), y = r.bottom + 4;
    if (x < 8) x = 8; if (y + h > innerHeight - 8) y = Math.max(8, r.top - h - 4);
    menu.style.left = x + "px"; menu.style.top = y + "px";
    const f = menu.querySelector("button:not([disabled])"); if (f) f.focus({ preventScroll: true });
  }
  function fechar() { menu.hidden = true; if (ancora) ancora.focus(); ancora = null; }
  tb.addEventListener("click", e => { const b = e.target.closest(".cj-btn"); if (!b) return; e.stopPropagation(); if (!menu.hidden && ancora === b) fechar(); else abrir(b); });
  menu.addEventListener("click", e => {
    e.stopPropagation();
    const b = e.target.closest("button[data-como]"); if (!b || b.disabled) return;
    if (b.dataset.como === "fechar") { fechar(); return; }
    const m = porNome(menu.dataset.m), btn = ancora;
    const ok = window.FICHA_CONJ.conjurar(m, b.dataset.como, b.dataset.c != null ? +b.dataset.c : null);
    fechar();
    if (ok && btn) { btn.classList.add("feito"); btn.textContent = "✓ Conjurada"; setTimeout(() => { btn.classList.remove("feito"); btn.textContent = "Conjurar"; }, 1800); const cb = document.querySelector(".conjbox"); if (cb) cb.classList.add("pisca"), setTimeout(() => cb.classList.remove("pisca"), 1200); }
  });
  document.addEventListener("click", e => { if (!menu.hidden && !menu.contains(e.target)) fechar(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) fechar(); });
  addEventListener("scroll", () => { if (!menu.hidden && Math.abs(scrollY - y0) > 60) fechar(); }, { passive: true });

  const st = document.createElement("style");
  st.textContent = `.cj-btn{font:600 12px "Barlow Condensed",sans-serif;text-transform:uppercase;border:1.5px solid var(--frame);background:var(--card,#fff);color:var(--ink);border-radius:5px;padding:3px 7px;cursor:pointer;white-space:nowrap;min-height:28px}
.cj-btn:hover{background:#4b3420;color:#f7efdc}
.cj-btn.feito{background:#2f6a2f;border-color:#2f6a2f;color:#fff}
.cj-menu[hidden]{display:none!important}
.cj-menu{position:fixed;z-index:70;min-width:240px;max-width:calc(100vw - 16px);background:var(--paper,#f1e6cd);border:1.5px solid var(--frame);border-radius:8px;box-shadow:0 8px 22px rgba(0,0,0,.35);padding:8px;display:grid;gap:5px}
.cj-menu .cj-tit{margin:0 0 2px;font:700 15px Barlow,sans-serif}
.cj-menu .cj-tit small{font-weight:400;color:var(--soft)}
.cj-menu button{text-align:left;border:1.5px solid var(--frame);background:var(--card,#fff);color:var(--ink);border-radius:6px;padding:6px 9px;font:600 14px Barlow,sans-serif;cursor:pointer}
.cj-menu button small{display:block;font-weight:400;font-size:12px;color:var(--soft)}
.cj-menu button:hover:not([disabled]),.cj-menu button:focus-visible{background:#4b3420;color:#f7efdc}
.cj-menu button:hover:not([disabled]) small{color:#e9dcc0}
.cj-menu button[disabled]{opacity:.45;cursor:not-allowed}
.cj-menu .cj-fechar{text-align:center;font:600 12px "Barlow Condensed",sans-serif;text-transform:uppercase}
.cj-menu .cj-aviso{margin:0;font-size:12px;color:var(--bad,#a1342f)}
.conjbox .slots{display:block!important;font-size:14px}
.conjbox .slots div{display:block;border:0;padding:0}
.conjbox .slots span{width:auto;font:inherit;text-transform:none}
.conjbox .slots .cj-lin{padding:6px 0;border-bottom:1px solid var(--rule)}
.conjbox .slots .cj-cab{display:flex!important}
.conjbox .slots .cj-extra{display:flex!important;padding:6px 0 0}
.conjbox .slots .cj-dias{display:inline-flex}
.conjbox .slots .nota{font-size:12px;color:var(--soft)}
.conjbox .cj-cab{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.conjbox .cj-cab b{font:700 14px "Barlow Condensed",sans-serif;min-width:26px}
.conjbox .cj-dias{display:inline-flex;gap:5px}
.conjbox .cj-dias .dia{cursor:pointer}
.conjbox .cj-liv{margin-left:auto;font:600 13px "Barlow Condensed",sans-serif}
.conjbox .cj-hist{margin:5px 0 0;padding-left:20px;font-size:13px;display:grid;gap:2px}
.conjbox .cj-hist li small{color:var(--soft)}
.conjbox .cj-rec{color:#2f6a2f}
.conjbox .cj-x{border:0;background:none;color:var(--soft);cursor:pointer;font-size:15px;line-height:1;padding:0 4px}
.conjbox .cj-x:hover{color:var(--bad,#a1342f)}
.conjbox .cj-extra{font-size:13px;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.conjbox .cj-per{font:600 12px "Barlow Condensed",sans-serif;border:1.5px solid var(--frame);background:var(--card,#fff);border-radius:5px;padding:2px 8px;cursor:pointer}
.conjbox.pisca{box-shadow:0 0 0 3px #b7862a}`;
  document.head.appendChild(st);
})();
