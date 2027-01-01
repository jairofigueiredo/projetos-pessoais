// Ficha: painel de rituais. Mostra quais magias preparadas hoje podem ser
// conjuradas como ritual (10 minutos a mais, sem gastar espaço) e deixa
// preparar ou tirar rituais daqui mesmo. Um ritual continua ocupando uma vaga
// de magia preparada: o painel avisa quando o limite passa.
// Usa a mesma gravação do Grimório ("grimorio-<id>-hoje").
(function () {
  "use strict";
  const G = window.GRIMORIO, tb = document.getElementById("spells");
  if (!G || !tb) return;
  const KH = "grimorio-" + G.id + "-hoje";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const le = () => { try { return JSON.parse(localStorage.getItem(KH) || "{}"); } catch (e) { return {}; } };
  const conta = m => !m.origem || m.origem === "Lista do druida" || /^Livro de magias|^Truque de Mago/.test(m.origem);
  const fixa = m => /^Sempre preparada/.test(m.origem || "");
  const ORD = { "Truque": 0, "1º": 1, "2º": 2, "3º": 3, "4º": 4, "5º": 5, "6º": 6, "7º": 7, "8º": 8, "9º": 9 };
  const RIT = G.magias.filter(m => m.ritual).sort((a, b) => (ORD[a.circulo] - ORD[b.circulo]) || a.nome.localeCompare(b.nome));
  if (!RIT.length) return;

  const box = document.createElement("div");
  box.className = "b rit";
  box.innerHTML = '<span class="t">Rituais</span><div id="ritCorpo"></div>';
  const ph = document.querySelector(".p2head");
  if (ph) ph.appendChild(box); else tb.closest(".b").insertAdjacentElement("afterend", box);
  const st = document.createElement("style");
  st.textContent = `.rit p{margin:4px 0;font-size:13px}
.rit .rit-prontos{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.rit .rit-chip{border:1.5px solid var(--frame);border-radius:6px;background:var(--card,#fff);padding:3px 8px;font:600 13px Barlow,sans-serif;cursor:pointer;color:var(--ink)}
.rit .rit-chip small{font-weight:400;color:var(--soft)}
.rit details summary{cursor:pointer;font:600 12px "Barlow Condensed",sans-serif;text-transform:uppercase;margin-top:6px}
.rit .rit-lista{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:2px 12px;margin-top:4px}
.rit .rit-lista label{display:flex;gap:6px;align-items:flex-start;font-size:13px}
.rit .rit-lista small{color:var(--soft)}
.rit .rit-aviso{color:var(--bad,#a1342f);font-weight:600}`;
  document.head.appendChild(st);

  function pintar() {
    const hj = le();
    const marcada = m => (m.nome in hj ? hj[m.nome] : m.hoje);
    const prep = G.magias.filter(m => marcada(m) && m.circulo !== "Truque" && conta(m)).length;
    const lim = G.limitePreparadas;
    const prontos = G.adeptoRitual ? RIT.slice() : RIT.filter(m => marcada(m) || fixa(m));
    const outros = RIT.filter(m => !prontos.includes(m));
    const cont = prep > lim ? `<span class="rit-aviso">Preparadas: ${prep} de ${lim}. Passou ${prep - lim}: tire alguma magia.</span>` : `Preparadas: ${prep} de ${lim}${prep < lim ? ` (cabem mais ${lim - prep})` : " ✓"}.`;
    document.getElementById("ritCorpo").innerHTML = `
      <p>${G.adeptoRitual ? `Adepto de Ritual: toda magia com a marca Ritual que está no seu livro sai como ritual sem precisar estar preparada. Leva 10 minutos a mais que o tempo normal, não gasta espaço e pode ser repetida quantas vezes quiser; só é preciso ler o livro. ${cont}` : `Conjurar como ritual leva 10 minutos a mais que o tempo normal e não gasta espaço de magia, quantas vezes quiser. A magia precisa estar preparada, e cada ritual ocupa uma vaga normal de preparada. ${cont}`}</p>
      <p><b>Prontos para ritual agora</b> (toque para ver a magia):</p>
      <div class="rit-prontos">${prontos.length ? prontos.map(m => `<button type="button" class="rit-chip" data-ver="${esc(m.nome)}">${esc(m.nome)} <small>${esc(m.circulo)} · ${esc(m.tempo)} + 10 min${fixa(m) ? " · sempre preparada" : ""}</small></button>`).join("") : '<span class="nota">Nenhum ritual preparado hoje.</span>'}</div>
      ${G.adeptoRitual ? "" : `<details><summary>Preparar ou tirar rituais (${RIT.length} na sua lista)</summary>
        <div class="rit-lista">${RIT.map(m => `<label><input type="checkbox" data-rit="${esc(m.nome)}" ${marcada(m) || fixa(m) ? "checked" : ""} ${fixa(m) ? "disabled" : ""}> <span><b>${esc(m.nome)}</b><br><small>${esc(m.circulo)} círculo · ${esc(m.escola || "")}${fixa(m) ? " · sempre preparada, não ocupa vaga" : ""}</small></span></label>`).join("")}</div>
        <p class="nota">Pelas regras, você troca as magias preparadas ao terminar um descanso longo.</p></details>`}`;
  }
  box.addEventListener("change", e => {
    const el = e.target.closest("[data-rit]"); if (!el) return;
    const m = G.magias.find(x => x.nome === el.dataset.rit); if (!m) return;
    const hj = le();
    if (el.checked === !!m.hoje) delete hj[m.nome]; else hj[m.nome] = el.checked;
    try { localStorage.setItem(KH, JSON.stringify(hj)); } catch (err) {}
    if (window.redesenharMagias) window.redesenharMagias();
    const d = box.querySelector("details"), aberto = d && d.open;
    pintar(); if (aberto) box.querySelector("details").open = true;
  });
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-ver]"); if (!b) return;
    e.stopPropagation();
    const td = [...tb.querySelectorAll("td.mnome")].find(t => t.dataset.m === b.dataset.ver);
    if (td) { td.scrollIntoView({ block: "center" }); td.click(); }
  });
  new MutationObserver(() => { const d = box.querySelector("details"), a = d && d.open; pintar(); if (a) box.querySelector("details").open = true; }).observe(tb, { childList: true });
  pintar();
})();
