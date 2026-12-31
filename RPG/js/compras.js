// Catálogo de compras: lê window.CATALOGO e guarda ouro e lista de desejos
// em "ficha-ebenus-compras" (vai junto na caixa de copiar e colar o estado).
(function () {
  "use strict";
  const C = window.CATALOGO; if (!C) return;
  const K = "ficha-ebenus-compras";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const po = n => n.toLocaleString("pt-BR") + " PO";
  const est = n => n > 0 ? `<span class="ev-estrelas" title="${n} de 5 para o Ebenus">${"★".repeat(n)}<span class="ev-vaz">${"★".repeat(5 - n)}</span></span>` : "";
  let st; try { st = JSON.parse(localStorage.getItem(K) || "null"); } catch (e) { st = null; }
  if (!st) st = { ouro: C.ouro, quero: [] };
  const salvar = () => { try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {} };
  const preco = (rar, ex) => Math.round((C.precos[rar] || 0) * (ex && ex.cons ? 0.5 : 1) + (ex && ex.base || 0));
  const ITENS = C.itens.map(([nome, rar, cat, sint, ef, nota, por, ex]) => ({ nome, rar, cat, sint, ef, nota, por, ex: ex || {}, preco: preco(rar, ex) }));
  const COMUNS = C.comuns.map(([nome, p, txt, nota]) => ({ nome, preco: p, txt, nota, comum: true }));
  const TODOS = [...ITENS, ...COMUNS];
  const acha = n => TODOS.find(x => x.nome === n);
  const quer = n => st.quero.includes(n);
  const $ = id => document.getElementById(id);

  $("cpOuro").value = st.ouro;
  $("cpSint").innerHTML = `<b>Sintonização ${C.sintonizados.length}/3</b> ${C.sintonizados.map(esc).join(" · ")}`;
  [...new Set(ITENS.map(i => i.cat))].forEach(c => $("fCat").insertAdjacentHTML("beforeend", `<option>${esc(c)}</option>`));
  Object.keys(C.precos).forEach(r => $("fRar").insertAdjacentHTML("beforeend", `<option>${esc(r)}</option>`));

  function desejos() {
    const L = st.quero.map(acha).filter(Boolean);
    if (!L.length) { $("cpDesejos").innerHTML = '<p class="cp-vazio">Nada marcado ainda. Use o botão “Quero” nos itens abaixo.</p>'; return; }
    const total = L.reduce((s, i) => s + i.preco, 0);
    $("cpDesejos").innerHTML = `<table class="cp-tab"><tr><th>Item</th><th>Preço</th><th>Com o ouro atual</th><th></th></tr>${L.map(i => {
      const pct = Math.min(100, Math.round(st.ouro / i.preco * 100));
      return `<tr><td><b>${esc(i.nome)}</b>${i.rar ? ` <span class="cp-rar ${esc(i.rar)}">${esc(i.rar)}</span>` : ""}</td><td class="n">${po(i.preco)}</td>
        <td><span class="cp-barra"><i style="width:${pct}%"></i></span> ${st.ouro >= i.preco ? "<b>dá para comprar</b>" : "faltam " + po(i.preco - st.ouro)}</td>
        <td><button type="button" class="cp-quero" aria-pressed="true" data-q="${esc(i.nome)}">Tirar</button></td></tr>`;
    }).join("")}<tr><td><b>Total da lista</b></td><td class="n"><b>${po(total)}</b></td><td colspan="2">${st.ouro >= total ? "Dá para comprar tudo." : "Faltam " + po(total - st.ouro) + " para tudo."}</td></tr></table>`;
  }
  function metas() {
    const fx = [["Agora (até 500 PO)", 0, 500], ["Meta do grupo (até 5.000 PO)", 501, 5000], ["Grande sonho (acima de 5.000 PO)", 5001, 1e9]];
    $("cpMetas").innerHTML = fx.map(([t, a, b]) => {
      const L = TODOS.filter(i => i.preco >= a && i.preco <= b && i.nota >= 4).sort((x, y) => y.nota - x.nota || x.preco - y.preco).slice(0, 6);
      return `<div class="cp-meta-box"><h3>${t}</h3><ul>${L.map(i => `<li>${est(i.nota)} <b>${esc(i.nome)}</b> — ${po(i.preco)}${i.sint && i.sint !== "" ? " · sintonização" : ""}</li>`).join("")}</ul></div>`;
    }).join("");
  }
  function comuns() {
    $("cpComuns").innerHTML = `<table class="cp-tab"><tr><th>Item</th><th>Preço</th><th>Para quê</th><th></th></tr>${COMUNS.sort((a, b) => b.nota - a.nota).map(i => `<tr><td><b>${esc(i.nome)}</b><br>${est(i.nota)}</td><td class="n${st.ouro >= i.preco ? " cp-preco ok" : ""}">${po(i.preco)}</td><td>${esc(i.txt)}</td><td><button type="button" class="cp-quero" aria-pressed="${quer(i.nome)}" data-q="${esc(i.nome)}">${quer(i.nome) ? "Na lista" : "Quero"}</button></td></tr>`).join("")}</table>`;
  }
  function itens() {
    const q = $("fQ").value.trim().toLowerCase(), cat = $("fCat").value, rar = $("fRar").value, ord = $("fOrd").value;
    let L = ITENS.filter(i => (!cat || i.cat === cat) && (!rar || i.rar === rar) && (!$("fSemSint").checked || !i.sint) && (!$("fCabe").checked || i.preco <= st.ouro) && (!q || (i.nome + " " + i.ef + " " + i.por).toLowerCase().includes(q)));
    L.sort(ord === "preco" ? (a, b) => a.preco - b.preco : ord === "nome" ? (a, b) => a.nome.localeCompare(b.nome) : (a, b) => b.nota - a.nota || a.preco - b.preco);
    $("cpItens").innerHTML = L.length ? L.map(i => `<article class="cp-item${quer(i.nome) ? " quero" : ""}">
      <h3>${esc(i.nome)} ${est(i.nota)}</h3>
      <div class="cp-meta"><span class="cp-rar ${esc(i.rar)}">${esc(i.rar)}</span><span class="cp-preco${i.preco <= st.ouro ? " ok" : ""}">${po(i.preco)}</span><span>${esc(i.cat)}</span>${i.sint ? `<span class="cp-sintag">Sintonização${i.sint !== "Sim" ? ": " + esc(i.sint) : ""}</span>` : '<span class="cp-sintag">Sem sintonização</span>'}</div>
      <p>${esc(i.ef)}</p><p class="por"><b>Para o Ebenus:</b> ${esc(i.por)}</p>
      ${i.ex.var ? `<p class="cp-var">${i.ex.var.map(([n, r]) => `${esc(n)}: ${po(preco(r, i.ex))}`).join(" · ")}</p>` : ""}
      <button type="button" class="cp-quero" aria-pressed="${quer(i.nome)}" data-q="${esc(i.nome)}">${quer(i.nome) ? "Na lista" : "Quero"}</button></article>`).join("") : '<p class="cp-vazio">Nenhum item com esses filtros.</p>';
  }
  const tudo = () => { desejos(); metas(); comuns(); itens(); };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-q]"); if (!b) return;
    const n = b.dataset.q; st.quero = quer(n) ? st.quero.filter(x => x !== n) : [...st.quero, n]; salvar(); tudo();
  });
  $("cpOuro").addEventListener("input", () => { st.ouro = Math.max(0, parseInt($("cpOuro").value, 10) || 0); salvar(); desejos(); comuns(); itens(); });
  ["fQ", "fCat", "fRar", "fOrd", "fSemSint", "fCabe"].forEach(id => $(id).addEventListener("input", itens));
  tudo();
})();
