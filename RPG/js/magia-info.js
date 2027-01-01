// Ficha: ao passar o mouse (ou tocar) no nome de uma magia preparada, abre uma
// janela com a descrição completa do Grimório e a fala da conjuração.
// A fala pode ser editada; fica salva em "ficha-<id>-falas" (vai junto na
// caixa de copiar/colar o estado) e o Grimório também mostra a versão editada.
(function () {
  "use strict";
  const G = window.GRIMORIO, tb = document.getElementById("spells");
  if (!G || !tb) return;
  const FK = "ficha-" + (window.FICHA_ID || G.id) + "-falas";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s*\+\d+$/, "").trim();
  const POR = {}; G.magias.forEach(m => { POR[norm(m.nome)] = m; });
  const un = () => { try { return localStorage.getItem("ficha-unidades") === "ft" ? "ft" : "m"; } catch (e) { return "m"; } };
  const t = v => (v && typeof v === "object" ? v[un()] : v) || "";
  let falas = {}; try { falas = JSON.parse(localStorage.getItem(FK) || "{}"); } catch (e) { falas = {}; }
  const salvar = () => { try { localStorage.setItem(FK, JSON.stringify(falas)); } catch (e) {} };
  const falaDe = m => (m.nome in falas ? falas[m.nome] : m.palavras) || "";

  const pop = document.createElement("div");
  pop.className = "mpop"; pop.hidden = true; pop.setAttribute("role", "dialog");
  document.body.appendChild(pop);
  let atual = null, fixa = false, ancora = null, timer = 0, editando = false;

  function conteudo(m) {
    const comp = [m.v, m.s].filter(x => x && x !== "—").join(", ") + (m.m && m.m !== "—" ? (m.v || m.s ? ", " : "") + "M (" + esc(m.m) + ")" : "");
    const tags = [m.conc ? "Concentração" : "", m.ritual ? "Ritual" : ""].filter(Boolean).map(x => `<span class="tag">${x}</span>`).join("");
    const f = falaDe(m);
    let fala;
    if (editando) {
      fala = `<textarea id="mpTxt" aria-label="Fala da conjuração de ${esc(m.nome)}">${esc(f)}</textarea>
        <div class="acts"><button type="button" class="pri" data-a="salvar">Salvar fala</button><button type="button" data-a="cancelar">Cancelar</button>
        ${m.nome in falas && m.palavras ? '<button type="button" data-a="original">Voltar à do Grimório</button>' : ""}</div>`;
    } else {
      fala = (f ? `<q>${esc(f)}</q>` : '<span class="vazia">Nenhuma fala ainda.</span>') +
        (fixa ? `<div class="acts"><button type="button" data-a="editar">${f ? "Editar fala" : "Escrever fala"}</button></div>` : "");
    }
    return `<button type="button" class="x" data-a="fechar" aria-label="Fechar">×</button>
      <h4>${esc(m.nome)}</h4>
      <p class="mc">${m.circulo === "Truque" ? "Truque" : esc(m.circulo) + " círculo"}${m.escola ? " · " + esc(m.escola) : ""}${tags}</p>
      <dl><dt>Tempo</dt><dd>${esc(m.tempo)}</dd><dt>Alcance</dt><dd>${esc(t(m.alcance))}</dd>
      <dt>Alvos</dt><dd>${esc(t(m.alvos))}</dd><dt>Componentes</dt><dd>${comp || "—"}</dd>
      <dt>Duração</dt><dd>${esc(m.duracao)}</dd></dl>
      <p class="ef">${esc(t(m.efeito))}</p>
      <div class="fala"><b>Fala da conjuração</b>${fala}</div>
      ${fixa ? "" : '<p class="dica">Clique no nome para fixar a janela e editar a fala.</p>'}`;
  }

  function posicionar() {
    if (!ancora || pop.hidden) return;
    const r = ancora.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, vw = innerWidth, vh = innerHeight;
    let x = r.right + 10, y = r.top - 10;
    if (x + w > vw - 8) x = Math.max(8, Math.min(r.left, vw - w - 8));
    if (x < r.right && x + w > r.left) { y = r.bottom + 6; if (y + h > vh - 8) y = r.top - h - 6; }
    y = Math.max(8, Math.min(y, vh - h - 8));
    pop.style.left = x + "px"; pop.style.top = y + "px";
  }
  function abrir(m, el, fixar) {
    atual = m; ancora = el; fixa = !!fixar; editando = false;
    pop.innerHTML = conteudo(m); pop.hidden = false; pop.scrollTop = 0;
    pop.setAttribute("aria-label", "Magia " + m.nome); posicionar();
  }
  function fechar() { pop.hidden = true; atual = null; fixa = false; editando = false; ancora = null; }
  function redesenhar() { pop.innerHTML = conteudo(atual); posicionar(); }

  function marcar() {
    tb.querySelectorAll("tr").forEach(tr => {
      const td = tr.children[1]; if (!td || td.classList.contains("mnome")) return;
      const m = POR[norm(td.textContent)]; if (!m) return;
      td.classList.add("mnome"); td.dataset.m = m.nome; td.tabIndex = 0;
      td.setAttribute("aria-label", m.nome + ": ver descrição completa");
      td.innerHTML = `<span class="mlink">${esc(td.textContent)}</span>`;
    });
  }
  marcar();
  new MutationObserver(marcar).observe(tb, { childList: true, subtree: true });

  const achar = e => { const td = e.target.closest && e.target.closest("td.mnome"); return td ? [td, POR[norm(td.dataset.m)]] : [null, null]; };
  const fino = matchMedia("(hover:hover) and (pointer:fine)");
  tb.addEventListener("mouseover", e => {
    if (!fino.matches || fixa) return; const [td, m] = achar(e); if (!m) return;
    clearTimeout(timer); timer = setTimeout(() => abrir(m, td, false), 160);
  });
  tb.addEventListener("mouseout", e => {
    if (fixa) return; const [td] = achar(e); if (!td || td.contains(e.relatedTarget)) return;
    clearTimeout(timer); timer = setTimeout(() => { if (!fixa && !pop.matches(":hover")) fechar(); }, 220);
  });
  pop.addEventListener("mouseleave", () => { if (!fixa) { clearTimeout(timer); timer = setTimeout(() => { if (!fixa) fechar(); }, 220); } });
  pop.addEventListener("mouseenter", () => clearTimeout(timer));
  tb.addEventListener("click", e => {
    const [td, m] = achar(e); if (!m) return;
    clearTimeout(timer);
    if (fixa && atual === m) { fechar(); return; }
    abrir(m, td, true);
  });
  tb.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return; const [td, m] = achar(e); if (!m) return;
    e.preventDefault(); abrir(m, td, true); const b = pop.querySelector("[data-a=editar],[data-a=fechar]"); if (b) b.focus();
  });
  pop.addEventListener("click", e => {
    const a = e.target.closest("[data-a]"); if (!a || !atual) return;
    const ac = a.dataset.a;
    if (ac === "fechar") { const el = ancora; fechar(); if (el) el.focus(); return; }
    if (ac === "editar") { editando = true; redesenhar(); const x = document.getElementById("mpTxt"); if (x) { x.focus(); x.setSelectionRange(x.value.length, x.value.length); } return; }
    if (ac === "cancelar") { editando = false; redesenhar(); return; }
    if (ac === "salvar") {
      const v = document.getElementById("mpTxt").value.trim();
      if (v === (atual.palavras || "")) delete falas[atual.nome]; else falas[atual.nome] = v;
      salvar(); editando = false; redesenhar(); return;
    }
    if (ac === "original") { delete falas[atual.nome]; salvar(); editando = false; redesenhar(); }
  });
  document.addEventListener("click", e => { if (fixa && e.target.isConnected && !pop.contains(e.target) && !(e.target.closest && e.target.closest("td.mnome"))) fechar(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !pop.hidden) { const el = ancora; fechar(); if (el && el.focus) el.focus(); } });
  addEventListener("scroll", () => { if (!pop.hidden) { if (fixa) posicionar(); else fechar(); } }, { passive: true });
  addEventListener("resize", posicionar);
})();
