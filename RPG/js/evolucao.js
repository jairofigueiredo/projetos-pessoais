// Planejador de evolução: lê window.EVOLUCAO, guarda as escolhas em
// "ficha-<id>-evolucao" (vai junto na caixa de copiar e colar o estado da ficha).
(function () {
  "use strict";
  const E = window.EVOLUCAO; if (!E) return;
  const K = "ficha-" + E.id + "-evolucao";
  const AT = ["For", "Des", "Con", "Int", "Sab", "Car"];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = v => Math.floor((v - 10) / 2);
  const sg = n => (n >= 0 ? "+" : "−") + Math.abs(n);
  const est = n => n > 0 ? `<span class="ev-estrelas" title="${n} de 5 para o Ebenus">${"★".repeat(n)}<span class="ev-vaz">${"★".repeat(5 - n)}</span></span>` : '<span class="ev-estrelas" title="Não recomendado">—</span>';
  const clone = o => JSON.parse(JSON.stringify(o));
  let st; try { st = JSON.parse(localStorage.getItem(K) || "null"); } catch (e) { st = null; }
  if (!st || !st.niveis) st = { niveis: clone(E.sugestao) };
  const salvar = () => { try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {} };
  const N = n => (st.niveis[n] = st.niveis[n] || {});
  const TAL = Object.fromEntries(E.talentos.map(t => [t.id, t]));
  const DAD = Object.fromEntries(E.dadivas.map(t => [t.id, t]));

  // ---------- Cálculo nível a nível ----------
  function calcular() {
    const linhas = [];
    let ab = E.ab.slice(), pegos = new Set(E.talentosTem), vigor = 0, dados = 0, resConst = false;
    const base = E.pvAtual - E.nivelAtual * md(E.ab[2]);
    for (let n = E.nivelAtual; n <= 20; n++) {
      const avisos = [];
      if (n > E.nivelAtual) {
        const c = N(n);
        dados += c.pv === "rolado" && c.pvRol >= 1 && c.pvRol <= 8 ? +c.pvRol : 5;
        const aplicar = (atrs, teto) => (atrs || []).forEach(a => { const i = AT.indexOf(a); if (i >= 0) { if (ab[i] >= teto) avisos.push(`${a} já está em ${teto}`); ab[i] = Math.min(teto, ab[i] + 1); } });
        if (c.talento) {
          const t = TAL[c.talento];
          if (t && t.id !== "asi" && pegos.has(t.id)) avisos.push(`${t.nome} já foi escolhido antes`);
          if (t) {
            pegos.add(t.id);
            if (t.id === "asi") { const a = c.atr && c.atr.length ? c.atr : ["Sab", "Con"]; aplicar([a[0] || "Sab", a[1] || a[0] || "Con"], 20); }
            else if (Array.isArray(t.atr)) aplicar([(c.atr || [])[0] || t.atr[0]], 20);
            if (t.id === "vigoroso") vigor += 2 * n;
            if (t.id === "resiliente") resConst = true;
          }
        }
        if (c.dadiva) aplicar([(c.atr || [])[0] || "Sab"], 30);
        if (pegos.has("vigoroso") && c.talento !== "vigoroso") vigor += 2;
      }
      const T = E.tabela[n], sab = md(ab[4]), con = md(ab[2]);
      const pv = base + dados + n * con + vigor;
      const cd = 8 + T.pb + sab, atq = T.pb + sab;
      const dTruque = n >= 17 ? 4 : n >= 11 ? 3 : 2;
      const dSopro = n >= 17 ? 4 : n >= 11 ? 3 : 2;
      const dAux = n >= 14 ? 4 : n >= 10 ? 3 : 2;
      const concSalv = con + (resConst ? T.pb : 0);
      linhas.push({ n, T, ab: ab.slice(), pv, cd, atq, sab, con, dTruque, dSopro, dAux, concSalv, avisos,
        nd: n >= 8 ? "1" : "1/2", formas: n >= 8 ? 8 : 6, rec: Math.min(Math.ceil(n / 2), 99), truques: T.truques + 1 });
    }
    return linhas;
  }

  // ---------- Projeção ----------
  function pintarProjecao(L) {
    const ant = {};
    let h = `<tr><th>Nível</th><th>Prof.</th><th>PV</th><th>Sab</th><th>Con</th><th>CD</th><th>Ataque</th><th>Espaços (1º→9º)</th><th>Prep.</th><th>Truques</th><th>Forma Selvagem</th><th>Auxílio da Terra</th><th>Sopro</th><th>Truque de dano</th><th>Salv. de concentração</th></tr>`;
    L.forEach((r, i) => {
      const p = i ? L[i - 1] : null, up = (a, b) => p && a !== b ? ' class="up"' : "";
      h += `<tr class="${r.n === E.nivelAtual ? "hoje" : r.n === E.nivelAtual + 1 ? "prox" : ""}">
        <td>${r.n}${r.n === E.nivelAtual ? " (hoje)" : ""}</td>
        <td${up(r.T.pb, p && p.T.pb)}>+${r.T.pb}</td>
        <td${up(r.pv, p && p.pv)}>${r.pv}</td>
        <td${up(r.ab[4], p && p.ab[4])}>${r.ab[4]} (${sg(r.sab)})</td>
        <td${up(r.ab[2], p && p.ab[2])}>${r.ab[2]} (${sg(r.con)})</td>
        <td${up(r.cd, p && p.cd)}>${r.cd} (${r.cd + E.foice})</td>
        <td${up(r.atq, p && p.atq)}>${sg(r.atq)} (${sg(r.atq + E.foice)})</td>
        <td${up(r.T.esp.join(), p && p.T.esp.join())}>${r.T.esp.join(" · ")}</td>
        <td${up(r.T.prep, p && p.T.prep)}>${r.T.prep}</td>
        <td${up(r.truques, p && p.truques)}>${r.truques}</td>
        <td${up(r.T.ws + r.nd, p && p.T.ws + p.nd)}>${r.T.ws} usos · ND ${r.nd}${r.n >= 8 ? " · voo" : ""} · +${r.n} PV temp.</td>
        <td${up(r.dAux, p && p.dAux)}>${r.dAux}d6 · CD ${r.cd}</td>
        <td${up(r.dSopro + "" + r.T.pb, p && p.dSopro + "" + p.T.pb)}>${r.T.pb}× · CD ${8 + r.con + r.T.pb} · ${r.dSopro}d10</td>
        <td${up(r.dTruque + r.sab, p && p.dTruque + p.sab)}>${r.dTruque}d8 ${sg(r.sab)}</td>
        <td${up(r.concSalv, p && p.concSalv)}>${sg(r.concSalv)} com vantagem</td></tr>`;
    });
    document.getElementById("evProj").innerHTML = h;
  }

  // ---------- Resumo do caminho ----------
  function pintarCaminho(L) {
    const chips = [];
    [8, 12, 16].forEach(n => {
      const c = N(n), t = TAL[c.talento];
      const atr = t ? (t.id === "asi" ? ((c.atr || [])[0] === (c.atr || [])[1] || !(c.atr || [])[1] ? `+2 ${(c.atr || [])[0] || "?"}` : `+1 ${c.atr[0]}, +1 ${c.atr[1]}`) : Array.isArray(t.atr) ? `+1 ${(c.atr || [])[0] || t.atr[0]}` : "sem atributo") : "";
      chips.push(t ? `<span class="ev-chip"><b>Nível ${n}</b>${esc(t.nome)} · ${atr}</span>` : `<span class="ev-chip vazio"><b>Nível ${n}</b>talento a escolher</span>`);
    });
    const d = DAD[N(19).dadiva];
    chips.push(d ? `<span class="ev-chip"><b>Nível 19</b>${esc(d.nome)}</span>` : '<span class="ev-chip vazio"><b>Nível 19</b>dádiva a escolher</span>');
    const f = (N(8).formas || []).map(id => (E.formas.find(x => x.id === id) || {}).nome).filter(Boolean);
    chips.push(`<span class="ev-chip${f.length ? "" : " vazio"}"><b>Formas novas (8)</b>${f.length ? esc(f.join(", ")) : "a escolher"}</span>`);
    if (N(10).truque) chips.push(`<span class="ev-chip"><b>Truque (10)</b>${esc(N(10).truque)}</span>`);
    const fim = L[L.length - 1];
    chips.push(`<span class="ev-chip"><b>No nível 20</b>Sab ${fim.ab[4]} · Con ${fim.ab[2]} · ${fim.pv} PV · CD ${fim.cd}</span>`);
    document.getElementById("evCaminho").innerHTML = chips.join("");
  }

  // ---------- Cartões de cada nível ----------
  const abertos = new Set([E.nivelAtual + 1]);
  function campoPv(n, r) {
    const c = N(n);
    return `<div class="ev-campo"><b>Pontos de Vida</b>
      <label><input type="radio" name="pv${n}" data-n="${n}" data-k="pv" value="media" ${c.pv !== "rolado" ? "checked" : ""}> Média: 5 + Con (${sg(r.con)}) = ${5 + r.con}</label>
      <label><input type="radio" name="pv${n}" data-n="${n}" data-k="pv" value="rolado" ${c.pv === "rolado" ? "checked" : ""}> Rolei 1d8:</label>
      <input type="number" min="1" max="8" data-n="${n}" data-k="pvRol" value="${c.pvRol || ""}" style="width:64px" aria-label="Resultado do d8 no nível ${n}"></div>`;
  }
  function atrSelect(n, idx, lista, val) {
    return `<select data-n="${n}" data-k="atr" data-i="${idx}" aria-label="Atributo">${lista.map(a => `<option ${a === val ? "selected" : ""}>${a}</option>`).join("")}</select>`;
  }
  function campoTalento(n) {
    const c = N(n), t = TAL[c.talento];
    const grupos = [5, 4, 3, 2, 1, 0].map(k => {
      const ts = E.talentos.filter(x => x.nota === k); if (!ts.length) return "";
      return `<optgroup label="${k ? "★".repeat(k) + " para o Ebenus" : "Não serve ou não pode ainda"}">${ts.map(x => `<option value="${x.id}" ${x.id === c.talento ? "selected" : ""} ${x.bloqueado ? "disabled" : ""}>${esc(x.nome)}${x.cat === "Origem" ? " (Origem)" : ""}</option>`).join("")}</optgroup>`;
    }).join("");
    let atr = "";
    if (t && t.id === "asi") { const a = c.atr && c.atr.length ? c.atr : ["Sab", "Con"]; atr = `<p>Atributos: ${atrSelect(n, 0, AT, a[0])} e ${atrSelect(n, 1, AT, a[1] || a[0])} <span class="nota">(o mesmo duas vezes = +2)</span></p>`; }
    else if (t && Array.isArray(t.atr)) atr = `<p>+1 em: ${atrSelect(n, 0, t.atr, (c.atr || [])[0] || t.atr[0])}</p>`;
    return `<div class="ev-campo"><b>Talento do nível ${n}</b>
      <select data-n="${n}" data-k="talento"><option value="">escolher…</option>${grupos}</select>${atr}
      ${t ? `<p class="ev-desc">${est(t.nota)} <b>${esc(t.nome)}</b>${t.req ? ` <span class="nota">· Pré-requisito: ${esc(t.req)}</span>` : ""}<br>${esc(t.texto)}<span class="an">Para o Ebenus: ${esc(t.analise)}</span></p>` : ""}
      ${t && t.lista ? listaTalento(t) : ""}
      <details><summary class="nota">Ver todas as opções com a análise</summary>${E.talentos.map(x => `<p class="ev-desc">${est(x.nota)} <b>${esc(x.nome)}</b> <span class="nota">(${x.cat}${x.req ? " · " + esc(x.req) : ""})</span><br>${esc(x.texto)}<span class="an">${esc(x.analise)}</span></p>`).join("")}</details></div>`;
  }
  function listaTalento(t) {
    return `<details class="ev-magtal" open><summary class="nota">Magias de 1º círculo que você pode escolher (${t.id === "fadas" ? "Encantamento ou Adivinhação" : "Ilusão ou Necromancia"}), de qualquer lista</summary>
      <table class="cp-tab"><tr><th>Magia</th><th>Escola</th><th>Listas</th><th>Para o Ebenus</th></tr>${E[t.lista].map(m => `<tr><td><b>${esc(m.nome)}</b>${m.ja ? '<br><span class="nota">já na sua lista</span>' : ""}</td><td>${esc(m.escola)}</td><td class="nota">${esc(m.listas)}</td><td>${est(m.nota)} ${esc(m.txt)}</td></tr>`).join("")}</table></details>`;
  }
  function campoDadiva(n) {
    const c = N(n), d = DAD[c.dadiva];
    return `<div class="ev-campo"><b>Dádiva Épica</b>
      <select data-n="${n}" data-k="dadiva"><option value="">escolher…</option>${E.dadivas.map(x => `<option value="${x.id}" ${x.id === c.dadiva ? "selected" : ""}>${"★".repeat(x.nota) || "—"} ${esc(x.nome)}</option>`).join("")}</select>
      ${d ? `<p>+1 em: ${atrSelect(n, 0, d.id === "irresistivel" ? ["For", "Des"] : d.id === "recordacao" ? ["Int", "Sab", "Car"] : AT, (c.atr || [])[0] || "Sab")} <span class="nota">(até 30)</span></p><p class="ev-desc">${est(d.nota)} ${esc(d.texto)}<span class="an">${esc(d.analise)}</span></p>` : ""}</div>`;
  }
  function campoFormas(n) {
    const sel = N(n).formas || [];
    return `<div class="ev-campo"><b>Duas formas novas (ND até 1, voo liberado)</b>
      <p class="nota">Na Forma Selvagem de 2024 você mantém os seus PV e ganha PV temporários iguais ao nível; os PV da fera não contam. Escolha pela utilidade.</p>
      <div class="ev-lista">${E.formas.map(f => `<label><input type="checkbox" data-n="${n}" data-k="formas" value="${f.id}" ${sel.includes(f.id) ? "checked" : ""}> <span><b>${esc(f.nome)}</b> (ND ${f.nd}, ${f.tam}) — ${esc(f.resumo)}<small>${esc(f.uso)}</small></span></label>`).join("")}</div>
      ${sel.length > 2 ? '<p class="ev-aviso">São só 2 formas novas neste nível (de 6 para 8). Você troca uma forma a cada descanso longo.</p>' : ""}
      <p class="nota">${esc(E.formasNota)}</p></div>`;
  }
  function campoMagias(n, circ) {
    const k = "magias" + circ, sel = N(n)[k] || [];
    return `<div class="ev-campo"><b>Magias de ${circ}º círculo que você quer usar</b>
      <p class="nota">Não é decisão fixa: você prepara a cada descanso longo. Marque as que pretende levar.</p>
      <div class="ev-lista">${E.magias[circ].map(([nm, nota, tx]) => `<label><input type="checkbox" data-n="${n}" data-k="${k}" value="${esc(nm)}" ${sel.includes(nm) ? "checked" : ""}> <span>${est(nota)} <b>${esc(nm)}</b><small>${esc(tx)}</small></span></label>`).join("")}</div></div>`;
  }
  function campoTruque(n) {
    const c = N(n);
    return `<div class="ev-campo"><b>Truque novo</b>
      <select data-n="${n}" data-k="truque"><option value="">escolher…</option>${E.truquesNovos.map(t => `<option ${t.nome === c.truque ? "selected" : ""}>${esc(t.nome)}</option>`).join("")}</select>
      <div class="ev-lista">${E.truquesNovos.map(t => `<p class="ev-desc">${est(t.nota)} <b>${esc(t.nome)}</b> — ${esc(t.txt)}</p>`).join("")}</div></div>`;
  }
  function pintarNiveis(L) {
    const porN = Object.fromEntries(L.map(r => [r.n, r]));
    document.getElementById("evNiveis").innerHTML = Object.keys(E.niveis).map(Number).map(n => {
      const nv = E.niveis[n], r = porN[n], rp = porN[n - 1];
      const dec = nv.decisoes.map(d => d === "pv" ? campoPv(n, r) : d === "talento" ? campoTalento(n) : d === "dadiva" ? campoDadiva(n) : d === "formas" ? campoFormas(n) : d === "truque" ? campoTruque(n) : d.startsWith("magias") ? campoMagias(n, +d.slice(6)) : "").join("");
      const tags = nv.decisoes.filter(d => d !== "pv").map(d => `<span class="ev-tag dec">${{ talento: "Talento", dadiva: "Dádiva Épica", formas: "Formas", truque: "Truque" }[d] || "Magias " + d.slice(6) + "º"}</span>`).join("");
      return `<details class="ev-nivel" data-nivel="${n}" ${abertos.has(n) ? "open" : ""}>
        <summary><span class="ev-n">Nível ${n}</span><span class="ev-t">${esc(nv.titulo)}</span>${tags}<span class="ev-tag">${r.pv} PV · CD ${r.cd}</span></summary>
        <div class="ev-corpo">
          <div class="ev-auto"><h3>Chega sozinho</h3>${nv.auto.map(([a, b]) => `<p><b>${esc(a)}.</b> ${esc(b)}</p>`).join("")}
            <p><b>Pontos de Vida.</b> ${rp ? rp.pv : E.pvAtual} → ${r.pv}.</p>
            ${r.avisos.map(a => `<p class="ev-aviso">${esc(a)}.</p>`).join("")}</div>
          <div class="ev-dec"><h3>Suas decisões</h3>${dec}</div>
        </div></details>`;
    }).join("");
  }
  function tudo() { const L = calcular(); pintarProjecao(L); pintarCaminho(L); pintarNiveis(L); }

  // ---------- Eventos ----------
  const box = document.getElementById("evNiveis");
  box.addEventListener("toggle", e => { const d = e.target.closest && e.target.closest(".ev-nivel"); if (d && e.target === d) { const n = +d.dataset.nivel; d.open ? abertos.add(n) : abertos.delete(n); } }, true);
  box.addEventListener("change", e => {
    const el = e.target, n = el.dataset.n, k = el.dataset.k; if (!n || !k) return;
    const c = N(n);
    if (k === "atr") { c.atr = c.atr || []; c.atr[+el.dataset.i] = el.value; }
    else if (el.type === "checkbox") { const s = new Set(c[k] || []); el.checked ? s.add(el.value) : s.delete(el.value); c[k] = [...s]; }
    else if (k === "pvRol") { c.pvRol = parseInt(el.value, 10) || null; c.pv = "rolado"; }
    else {
      c[k] = el.value;
      if (k === "talento") { const t = TAL[el.value]; c.atr = !t ? [] : t.id === "asi" ? ["Sab", "Con"] : Array.isArray(t.atr) ? [t.atr.includes("Sab") ? "Sab" : t.atr[0]] : []; }
      if (k === "dadiva") c.atr = [el.value === "irresistivel" ? "For" : "Sab"];
    }
    salvar();
    const y = scrollY; tudo(); scrollTo(0, y);
  });
  document.getElementById("evSugestao").addEventListener("click", () => { st = { niveis: clone(E.sugestao) }; salvar(); tudo(); });
  document.getElementById("evLimpar").addEventListener("click", () => { st = { niveis: {} }; salvar(); tudo(); });
  tudo();
})();
