// Ferramentas de mesa da ficha: Pontos de Vida (dano, cura, PV temporários),
// espaços de magia que ficam salvos e botões de Descanso Curto e Descanso Longo.
// Lê os dados do personagem em window.PERSONAGEM (pasta dados/).
(function () {
  "use strict";
  const P = window.PERSONAGEM;
  if (!P) return;

  const TIPOS = ["Ácido", "Contundente", "Cortante", "Elétrico", "Energético", "Gélido", "Ígneo",
    "Necrótico", "Perfurante", "Psíquico", "Radiante", "Trovejante", "Venenoso"];
  const KEY = "ficha-" + P.id + "-ferramentas";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const d = n => 1 + Math.floor(Math.random() * n);

  let st = { usados: P.espacos.map(() => 0), mortes: { s: 0, f: 0 }, efeitos: {}, recNatUsada: false, hist: [], ativos: [], criaturas: [], ui: { painel: true, criaturas: true } };
  try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) st = Object.assign(st, s); } catch (e) {}
  const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  // ---------- Campos de PV da ficha (são eles que guardam os valores) ----------
  const campo = k => document.querySelector('.f[data-k="' + k + '"]');
  const ler = k => { const f = campo(k); const v = f ? parseInt(f.textContent, 10) : NaN; return isNaN(v) ? null : v; };
  const gravar = (k, v) => { const f = campo(k); if (!f) return; f.textContent = String(v); f.dispatchEvent(new Event("input")); };
  const pvAtual = () => { const v = ler("hpc"); return v === null ? P.pvMax : v; };
  const pvTemp = () => ler("hpt") || 0;
  const dvGastos = () => ler("hdu") || 0;

  const estilo = document.createElement("style");
  estilo.textContent = "\n.ferr{margin-bottom:12px}\n.ferr-top{display:flex;align-items:center;gap:14px;flex-wrap:wrap;cursor:pointer;list-style:none}\n.ferr-top::-webkit-details-marker,.ferr-cr>summary::-webkit-details-marker{display:none}\n.ferr-top::before,.ferr-cr>summary::before{content:\"▸\";font-size:13px}\n.ferr[open]>.ferr-top::before,.ferr-cr[open]>summary::before{content:\"▾\"}\n.ferr-cr>summary{display:flex;align-items:center;gap:8px;cursor:pointer;list-style:none}\n.ferr-cr>summary h4{display:inline}\n.ferr-pv{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:15px}\n.ferr-pv b{font-size:20px}\n.ferr-temp{color:#1f5f8b;font-weight:600}\n.ferr-bar{display:inline-block;width:160px;height:10px;border:1.5px solid var(--ink);border-radius:6px;overflow:hidden;background:var(--card,#fff)}\n.ferr-bar i{display:block;height:100%;background:#2f7a44}\n.ferr-bar i.mid{background:#b7862a}.ferr-bar i.low{background:#9b2c1c}\n.ferr-row{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;margin-top:8px}\n.ferr-num{display:flex;flex-direction:column;gap:2px;font:600 12px \"Barlow Condensed\",sans-serif;text-transform:uppercase}\n.ferr-num input,.ferr-num select{font:15px \"Barlow\",sans-serif;padding:4px 6px;border:1.5px solid var(--ink);border-radius:6px;background:var(--card,#fff);min-width:70px}\n.ferr-num input{width:90px}\n.ferr-b{border:1.5px solid var(--ink);background:var(--card,#fff);color:var(--ink);border-radius:6px;padding:6px 12px;font:600 13px \"Barlow Condensed\",sans-serif;text-transform:uppercase;cursor:pointer}\n.ferr-b.bad{background:#9b2c1c;border-color:#9b2c1c;color:#fff}\n.ferr-b.good{background:#2f7a44;border-color:#2f7a44;color:#fff}\n.ferr-b:focus-visible,.ferr-num input:focus-visible,.ferr-num select:focus-visible{outline:2px solid #1f5f8b;outline-offset:2px}\n.ferr-tog{font-size:14px;display:flex;align-items:center;gap:4px}\n.ferr-note{font-size:13px;color:var(--soft)}\n.ferr-msg{margin:8px 0 0;font-size:14px;min-height:1em}\n.ferr .bad{color:#9b2c1c}\n.ferr-b.bad{color:#fff}\n.ferr-slots{font-size:14px}\n.ferr-rest{margin-top:10px;padding:10px 12px;border:1.5px dashed var(--ink);border-radius:8px;background:var(--card,#fafaf7)}\n.ferr-rest h4{margin:0 0 6px;font:700 15px \"Barlow Condensed\",sans-serif;text-transform:uppercase}\n.ferr-rest p{margin:6px 0}\n.ferr-list{margin:6px 0;padding-left:18px;font-size:14px}\n.slots .dia{cursor:pointer}\n.ferr-sec{margin-top:12px;padding-top:10px;border-top:1px solid var(--rule)}\n.ferr-sec h4{margin:0;font:700 14px \"Barlow Condensed\",sans-serif;text-transform:uppercase}\n.ferr-outro summary{cursor:pointer;font:600 12px \"Barlow Condensed\",sans-serif;text-transform:uppercase;padding:6px 0}\n.ferr-ativos{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:4px}\n.ferr-ativos li{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;padding:4px 8px;border:1px solid var(--rule);border-radius:6px;background:var(--card,#fff)}\n.ferr-ativos li.conc{border-color:#1f5f8b}\n.ferr-tag{font:600 11px \"Barlow Condensed\",sans-serif;text-transform:uppercase;color:#fff;background:#1f5f8b;border-radius:4px;padding:1px 5px}\n.ferr-mini{display:inline-block;width:80px;height:6px;background:#e4e4e0;border-radius:4px;overflow:hidden}\n.ferr-mini i{display:block;height:100%;background:#1f5f8b}\n.ferr-x{margin-left:auto;border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:var(--ink);padding:0 4px}\n.ferr-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;margin-top:8px}\n.ferr-card{border:1.5px solid var(--ink);border-radius:8px;padding:8px 10px;background:var(--card,#fff);font-size:14px;display:grid;gap:4px}\n.ferr-card.caida{opacity:.6}\n.ferr-card-h{display:flex;align-items:center;gap:6px}\n.ferr-tok{width:44px;height:44px;object-fit:contain}\n.ferr-card .ferr-bar{width:100%}\n.ferr-card input{font:15px \"Barlow\",sans-serif;padding:3px 6px;border:1.5px solid var(--ink);border-radius:6px}\n.ferr-conc{display:inline-flex;gap:6px;align-items:center;flex-wrap:wrap;margin-left:4px}\n.ferr-cards{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}\n.ferr-tok{border-radius:50%}\n.ferr-fi summary{cursor:pointer;font:600 12px \"Barlow Condensed\",sans-serif;text-transform:uppercase;padding:2px 0}\n.ferr-fi p{margin:3px 0;font-size:13px;line-height:1.35}\n.ferr-fi h5{margin:8px 0 2px;font:700 12px \"Barlow Condensed\",sans-serif;text-transform:uppercase;border-bottom:1px solid var(--rule)}\n.ferr-fi-tipo{font-style:italic;color:var(--soft)}\n.ferr-atr{width:100%;border-collapse:collapse;margin:4px 0;font-size:12px;text-align:center}\n.ferr-atr th{font:600 11px \"Barlow Condensed\",sans-serif;text-transform:uppercase;color:var(--soft)}\n.ferr-atr td{padding:1px 2px}\n.ferr-atr small{color:var(--soft)}\n.ferr-area{border-style:dashed}\n";
  document.head.appendChild(estilo);

  const paraRodadas = d => (d.r || 0) + (d.min || 0) * 10 + (d.h || 0) * 600;
  // Lista de invocações: familiar da ficha, magias de invocação (dados/invocacoes.js) e criaturas fixas antigas
  const INV = window.INVOCACOES && P.invocacoes !== false ? window.INVOCACOES(P) : [];
  const maxCirc = (P.espacos || []).length;
  const CRLISTA = [];
  if (P.familiar && window.FAMILIARES && window.FAMILIARES[P.familiar]) CRLISTA.push({ tipo: "fam", rotulo: "Familiar: " + window.FAMILIARES[P.familiar].nome.replace(/ \(familiar\)/, ""), f: window.FAMILIARES[P.familiar] });
  INV.filter(m => m.circ <= maxCirc).forEach(m => CRLISTA.push({ tipo: "mag", rotulo: `${m.magia} (${m.circ}º)${m.area ? " · área" : ""}`, m }));
  (P.criaturasPreset || []).forEach(c => CRLISTA.push({ tipo: "fixo", rotulo: c.nome, c }));
  const imgSrc = i => !i ? "" : i.indexOf("/") >= 0 ? i : "../../img/invocacoes/" + i + ".jpg";
  const durTxt = r => {
    if (r >= 600) { const h = Math.floor(r / 600), m = Math.round((r % 600) / 10); return h + " h" + (m ? " " + m + " min" : ""); }
    if (r >= 10 && r % 10 === 0) return (r / 10) + " min";
    if (r >= 10) return Math.floor(r / 10) + " min " + (r % 10) + " rod.";
    return r + (r === 1 ? " rodada" : " rodadas");
  };

  // ---------- Painel ----------
  const box = document.createElement("details");
  box.className = "b ferr";
  box.setAttribute("aria-label", "Pontos de vida e descanso");
  const efeitosHtml = P.efeitos.map(e => `<label class="ferr-tog"><input type="checkbox" data-ef="${e.id}"> ${esc(e.nome)}</label>`).join("");
  box.innerHTML = `
    <summary class="ferr-top">
      <span class="t" style="display:inline">Pontos de vida e descanso</span>
      <div class="ferr-pv" id="ferrPv"></div>
    </summary>
    <div class="ferr-row">
      <label class="ferr-num">Valor <input type="number" min="0" inputmode="numeric" id="ferrVal" placeholder="0"></label>
      <label class="ferr-num">Tipo de dano <select id="ferrTipo"><option value="">sem tipo</option>${TIPOS.map(t => `<option>${t}</option>`).join("")}</select></label>
      <button type="button" class="ferr-b bad" id="ferrDano">Dano</button>
      <button type="button" class="ferr-b good" id="ferrCura">Cura</button>
      <button type="button" class="ferr-b" id="ferrTemp">PV temp</button>
      ${P.pvTempFormaSelvagem ? `<button type="button" class="ferr-b" id="ferrTempWs" title="PV temporários ao entrar na Forma Selvagem">+${P.pvTempFormaSelvagem} Forma Selvagem</button>` : ""}
      <button type="button" class="ferr-b" id="ferrDesf">Desfazer</button>
    </div>
    <div class="ferr-row ferr-efs">${P.resistencias.length ? `<span class="ferr-note">Resistência fixa: ${P.resistencias.map(esc).join(", ")}.</span>` : ""}${efeitosHtml}</div>
    <p class="ferr-msg" id="ferrMsg" aria-live="polite"></p>
    <div class="ferr-row">
      <span class="ferr-slots" id="ferrSlots"></span>
    </div>
    <div class="ferr-sec">
      <h4>Efeitos ativos e Concentração</h4>
      <div class="ferr-row">
        <label class="ferr-num">Efeito <select id="efPre"><option value="">escolher…</option>${(P.efeitosPreset || []).map((e, i) => `<option value="${i}">${esc(e.nome)} (${durTxt(paraRodadas(e.dur))}${e.conc ? ", Concentração" : ""})</option>`).join("")}</select></label>
        <button type="button" class="ferr-b" id="efAdd">Ativar</button>
        <details class="ferr-outro"><summary>Outro efeito</summary>
          <div class="ferr-row">
            <label class="ferr-num">Nome <input type="text" id="efNome" style="width:160px"></label>
            <label class="ferr-num">Duração <input type="number" min="1" id="efN" value="1" style="width:70px"></label>
            <label class="ferr-num">Unidade <select id="efU"><option value="r">rodadas</option><option value="min" selected>minutos</option><option value="h">horas</option></select></label>
            <label class="ferr-tog"><input type="checkbox" id="efC"> Concentração</label>
            <button type="button" class="ferr-b" id="efAdd2">Adicionar</button>
          </div>
        </details>
      </div>
      <div class="ferr-row">
        <button type="button" class="ferr-b" data-passa="1">Próxima rodada</button>
        <button type="button" class="ferr-b" data-passa="10">Passar 1 min</button>
        <button type="button" class="ferr-b" data-passa="100">Passar 10 min</button>
        <button type="button" class="ferr-b" data-passa="600">Passar 1 h</button>
      </div>
      <ul class="ferr-ativos" id="efLista"></ul>
    </div>
    <details class="ferr-sec ferr-cr" id="crSec">
      <summary><h4>Criaturas invocadas <span id="crCont" class="ferr-note"></span></h4></summary>
      <div class="ferr-row">
        <label class="ferr-num">Magia ou familiar <select id="crPre"><option value="">escolher…</option>${CRLISTA.map((x, i) => `<option value="${i}">${esc(x.rotulo)}</option>`).join("")}</select></label>
        <label class="ferr-num" id="crFormaL" hidden>Forma <select id="crForma"></select></label>
        <label class="ferr-num" id="crCircL" hidden>Círculo <select id="crCirc"></select></label>
        <button type="button" class="ferr-b" id="crAdd">Invocar</button>
        <details class="ferr-outro"><summary>Outra criatura</summary>
          <div class="ferr-row">
            <label class="ferr-num">Nome <input type="text" id="crNome" style="width:160px"></label>
            <label class="ferr-num">CA <input type="number" id="crCa" value="10" style="width:60px"></label>
            <label class="ferr-num">PV <input type="number" id="crPv" value="10" style="width:70px"></label>
            <button type="button" class="ferr-b" id="crAdd2">Adicionar</button>
          </div>
        </details>
      </div>
      <div class="ferr-cards" id="crLista"></div>
    </details>
    <div class="ferr-row">
      <button type="button" class="ferr-b" id="ferrCurto">Descanso Curto</button>
      <button type="button" class="ferr-b" id="ferrLongo">Descanso Longo</button>
    </div>
    <div class="ferr-rest" id="ferrRest" hidden></div>`;
  const ancora = document.getElementById("condbar") || document.querySelector("section.page");
  ancora.parentNode.insertBefore(box, ancora.nextSibling && ancora.id === "condbar" ? ancora.nextSibling : ancora);
  const $ = id => document.getElementById(id);

  // Efeitos e Criaturas viram painéis próprios, separados de Pontos de vida e descanso
  const novoPainel = (titulo, extra) => {
    const d = document.createElement("details");
    d.className = "b ferr ferr-sep";
    d.innerHTML = `<summary class="ferr-top"><span class="t" style="display:inline">${titulo}</span>${extra || ""}</summary><p class="ferr-msg" aria-live="polite"></p>`;
    return d;
  };
  const efSecVelha = box.querySelector(".ferr-sec:not(.ferr-cr)");
  const efBox = novoPainel("Efeitos ativos e concentração", ' <span class="ferr-note" id="efResumo"></span>');
  efSecVelha.querySelector("h4").remove();
  while (efSecVelha.firstChild) efBox.insertBefore(efSecVelha.firstChild, efBox.lastChild);
  efSecVelha.remove();
  const crVelha = $("crSec");
  const crBox = novoPainel("Criaturas invocadas", ' <span id="crCont" class="ferr-note"></span>');
  crVelha.querySelector("summary").remove();
  while (crVelha.firstChild) crBox.insertBefore(crVelha.firstChild, crBox.lastChild);
  crVelha.remove(); crBox.id = "crSec";
  box.parentNode.insertBefore(crBox, box.nextSibling);
  box.parentNode.insertBefore(efBox, box.nextSibling);

  if (!st.ui) st.ui = { painel: true, criaturas: true };
  box.open = st.ui.painel !== false;
  efBox.open = st.ui.efeitos !== false;
  crBox.open = st.ui.criaturas !== false;
  box.addEventListener("toggle", e => { if (e.target !== box) return; st.ui.painel = box.open; salvar(); });
  efBox.addEventListener("toggle", e => { if (e.target !== efBox) return; st.ui.efeitos = efBox.open; salvar(); });
  crBox.addEventListener("toggle", e => { if (e.target !== crBox) return; st.ui.criaturas = crBox.open; salvar(); });
  // A mensagem aparece no painel onde você clicou por último
  let painelMsg = box;
  [box, efBox, crBox].forEach(b => ["pointerdown", "keydown"].forEach(ev => b.addEventListener(ev, () => { painelMsg = b; }, true)));
  const msg = html => {
    const alvo = painelMsg === box ? $("ferrMsg") : painelMsg.querySelector(":scope > .ferr-msg");
    [$("ferrMsg"), efBox.querySelector(":scope > .ferr-msg"), crBox.querySelector(":scope > .ferr-msg")].forEach(m => { if (m !== alvo) m.innerHTML = ""; });
    alvo.innerHTML = html;
  };
  const guardarHist = () => { st.hist.push({ hpc: pvAtual(), hpt: pvTemp(), hdu: dvGastos() }); if (st.hist.length > 20) st.hist.shift(); salvar(); };

  function pintarPv() {
    const a = pvAtual(), t = pvTemp(), pct = Math.max(0, Math.min(100, a / P.pvMax * 100));
    $("ferrPv").innerHTML = `<b>${a}</b> / ${P.pvMax}${t ? ` <span class="ferr-temp">+${t} temp</span>` : ""}
      <span class="ferr-bar"><i style="width:${pct}%" class="${pct <= 25 ? "low" : pct <= 50 ? "mid" : ""}"></i></span>
      <span class="ferr-note">Dados de Vida: ${P.dadosVida - dvGastos()} de ${P.dadosVida} (d${P.dadoVida})</span>`;
  }

  function resiste(tipo) {
    if (!tipo) return null;
    if (P.resistencias.includes(tipo)) return "Resistência a " + tipo;
    for (const e of P.efeitos) if (st.efeitos[e.id] && (e.tipos === "todos" || e.tipos.includes(tipo))) return e.nome;
    try {
      const c = JSON.parse(localStorage.getItem(P.chaveCondicoes) || "null");
      if (c && c.on && c.on.petrificado) return "Petrificado";
    } catch (e) {}
    return null;
  }

  function valor() { const v = parseInt($("ferrVal").value, 10); return isNaN(v) || v < 0 ? null : v; }

  $("ferrDano").addEventListener("click", () => {
    let v = valor(); if (v === null) { msg("Digite o valor do dano."); return; }
    const tipo = $("ferrTipo").value, r = resiste(tipo), bruto = v;
    if (r) v = Math.floor(v / 2);
    guardarHist();
    let t = pvTemp(), a = pvAtual();
    const doTemp = Math.min(t, v); t -= doTemp; const resto = v - doTemp;
    const novo = Math.max(0, a - resto), sobra = resto - a;
    gravar("hpt", t); gravar("hpc", novo);
    let txt = `${bruto}${tipo ? " de dano " + tipo : " de dano"}`;
    if (r) txt += ` → ${v} (metade por ${esc(r)})`;
    if (doTemp) txt += `; ${doTemp} saiu dos PV temporários`;
    txt += `. PV: ${a} → ${novo}.`;
    if (novo === 0 && a > 0) {
      txt += sobra >= P.pvMax ? ` <b class="bad">O dano que sobrou (${sobra}) chega aos PV máximos: morte instantânea.</b>`
        : ` <b class="bad">Caiu a 0 PV: fica Inconsciente e começa a fazer salvaguardas contra a morte.</b>`;
    } else if (novo === 0) {
      txt += ` <b class="bad">Dano com 0 PV conta 1 falha na salvaguarda contra a morte (2 se for Acerto Crítico).</b>`;
    }
    if (v > 0 && novo > 0) {
      const cd = Math.min(30, Math.max(10, Math.floor(v / 2)));
      txt += ` <span class="ferr-note">Se estiver concentrado: salvaguarda de Constituição CD ${cd} (bônus ${P.concentracao.bonus >= 0 ? "+" : ""}${P.concentracao.bonus}${P.concentracao.vantagem ? ", com Vantagem pelo " + esc(P.concentracao.vantagem) : ""}).</span>`;
    }
    msg(txt); pintarPv(); posDano(v, novo);
  });

  $("ferrCura").addEventListener("click", () => {
    const v = valor(); if (v === null) { msg("Digite quanto curou."); return; }
    guardarHist();
    const a = pvAtual(), novo = Math.min(P.pvMax, a + v);
    gravar("hpc", novo);
    if (a === 0 && novo > 0) { st.mortes = { s: 0, f: 0 }; salvar(); pintarMortes(); }
    msg(`Cura de ${v}. PV: ${a} → ${novo}${a + v > P.pvMax ? ` (o máximo é ${P.pvMax}; ${a + v - P.pvMax} se perdeu)` : ""}.${a === 0 ? " Voltou a ficar consciente, e as salvaguardas contra a morte zeram." : ""}`);
    pintarPv();
  });

  function darTemp(v) {
    guardarHist();
    const t = pvTemp();
    if (v > t) { gravar("hpt", v); msg(`PV temporários: ${t} → ${v}.`); }
    else msg(`PV temporários não se somam: fica o maior. Você já tem ${t}, então nada mudou.`);
    pintarPv();
  }
  $("ferrTemp").addEventListener("click", () => { const v = valor(); if (v === null) { msg("Digite quantos PV temporários ganhou."); return; } darTemp(v); });
  if ($("ferrTempWs")) $("ferrTempWs").addEventListener("click", () => darTemp(P.pvTempFormaSelvagem));

  $("ferrDesf").addEventListener("click", () => {
    const h = st.hist.pop(); if (!h) { msg("Nada para desfazer."); return; }
    gravar("hpc", h.hpc); gravar("hpt", h.hpt); gravar("hdu", h.hdu); salvar(); pintarPv();
    msg(`Desfeito. PV ${h.hpc}${h.hpt ? " +" + h.hpt + " temp" : ""}.`);
  });

  box.querySelectorAll("[data-ef]").forEach(c => {
    c.checked = !!st.efeitos[c.dataset.ef];
    c.addEventListener("change", () => { st.efeitos[c.dataset.ef] = c.checked; salvar(); });
  });

  ["hpc", "hpt", "hdu"].forEach(k => { const f = campo(k); if (f) f.addEventListener("input", pintarPv); });

  // ---------- Espaços de magia e histórico de conjurações (página 2) ----------
  // Cada espaço gasto fica registrado com a magia que o gastou; recuperações
  // (Pérola do Poder, Recuperação Natural, ajuste manual) entram no mesmo histórico.
  if (!st.conj) st.conj = [];
  const slotsEl = document.querySelector(".slots");
  const slotsBox = slotsEl && slotsEl.closest(".b");
  if (slotsBox) {
    const col = document.querySelector(".p2body > div:not(.b)");
    if (col) col.insertBefore(slotsBox, col.firstChild);
    slotsBox.classList.add("conjbox");
    const t = slotsBox.querySelector(".t"); if (t) t.textContent = "Espaços de magia e conjurações";
  }
  const perolaMax = P.perolaDoPoder || 0;
  const RNOME = (P.recuperacaoNatural && P.recuperacaoNatural.nome) || "Recuperação Natural";
  const RGRATIS = !!P.recuperacaoNatural && !P.recuperacaoNatural.semMagiaGratis;
  function pintarEspacos() {
    if (slotsEl) {
      const chip = (h, k) => h.t === "r"
        ? `<li class="cj-rec">↺ ${esc(h.fonte)}${h.n > 1 ? " ×" + h.n : ""} <button type="button" class="cj-x" data-cjx="${k}" aria-label="Desfazer">×</button></li>`
        : `<li>${esc(h.nome)}${h.circ && h.c != null && h.circ !== h.c + 1 ? ` <small>(de ${h.circ}º)</small>` : ""} <button type="button" class="cj-x" data-cjx="${k}" aria-label="Desfazer ${esc(h.nome)}">×</button></li>`;
      let h = P.espacos.map((n, i) => {
        const livres = n - st.usados[i];
        const hist = st.conj.map((x, k) => [x, k]).filter(([x]) => x.c === i);
        return `<div class="cj-lin"><div class="cj-cab"><b>${i + 1}º</b><span class="cj-dias">${Array.from({ length: n }, (_, j) => `<i class="dia${j < livres ? " on" : ""}" data-slot="${i}" role="checkbox" tabindex="0" aria-checked="${j < livres}" aria-label="Espaço de ${i + 1}º círculo ${j + 1}" title="${j < livres ? "Livre: clique para gastar sem magia registrada" : "Gasto: clique para recuperar (ajuste manual)"}"></i>`).join("")}</span><span class="cj-liv${livres ? "" : " bad"}">${livres}/${n}</span></div>
          ${hist.length ? `<ol class="cj-hist">${hist.map(([x, k]) => chip(x, k)).join("")}</ol>` : ""}</div>`;
      }).join("");
      const sem = st.conj.map((x, k) => [x, k]).filter(([x]) => x.t === "c" && x.c == null);
      if (sem.length) h += `<div class="cj-lin"><div class="cj-cab"><b>Sem espaço</b><span class="nota">rituais e conjurações grátis</span></div><ol class="cj-hist">${sem.map(([x, k]) => `<li>${esc(x.nome)} <small>(${x.como === "ritual" ? "ritual" : RNOME})</small> <button type="button" class="cj-x" data-cjx="${k}" aria-label="Desfazer">×</button></li>`).join("")}</ol></div>`;
      if (perolaMax) {
        const eleg = P.espacos.map((n, i) => i).filter(i => i < perolaMax && st.usados[i] > 0);
        h += `<div class="cj-extra"><b>Pérola do Poder</b> ${st.perolaUsada ? '<span class="nota">já usada hoje</span>' : eleg.length ? eleg.map(i => `<button type="button" class="cj-per" data-per="${i}">↺ ${i + 1}º</button>`).join("") : '<span class="nota">nenhum espaço de até 3º gasto</span>'}</div>`;
      }
      if (P.recuperacaoNatural) h += `<div class="cj-extra"><b>${RNOME}</b> <span class="nota">espaços no descanso curto: ${st.recNatUsada ? "usada" : "disponível"}${RGRATIS ? ` · magia do círculo grátis: ${st.recNatMagia ? "usada" : "disponível"}` : ""}</span></div>`;
      slotsEl.innerHTML = h;
    }
    $("ferrSlots").innerHTML = "Espaços livres: " + P.espacos.map((n, i) => {
      const livre = n - st.usados[i];
      return `<span class="${livre ? "" : "bad"}">${i + 1}º ${livre}/${n}</span>`;
    }).join(" · ");
  }
  const rodadasDe = txt => { const m = /(\d+)\s*(rodada|minuto|hora|dia)/i.exec(txt || ""); if (!m) return 10; const n = +m[1], u = m[2].toLowerCase(); return n * (u.startsWith("rod") ? 1 : u.startsWith("min") ? 10 : u.startsWith("hora") ? 600 : 14400); };
  // Usado pelo botão Conjurar da tabela de magias (js/conjurar.js)
  window.FICHA_CONJ = {
    espacos: P.espacos.slice(),
    livres: i => P.espacos[i] - st.usados[i],
    recNatMagiaLivre: () => RGRATIS && !st.recNatMagia,
    conjurar(m, como, c) {
      const circ = m.circulo === "Truque" ? 0 : parseInt(m.circulo, 10);
      if (como === "espaco") {
        if (c == null || P.espacos[c] - st.usados[c] <= 0) { msg("Não há espaço livre desse círculo."); return false; }
        st.usados[c]++;
      }
      if (como === "recnat") st.recNatMagia = true;
      st.conj.push({ t: "c", c: como === "espaco" ? c : null, circ, nome: m.nome, como });
      let extra = "";
      if (m.conc) extra = " " + ativar(m.nome, rodadasDe(m.duracao), true);
      salvar(); pintarEspacos(); painelMsg = box;
      const onde = como === "espaco" ? `gastou um espaço de ${c + 1}º círculo` : como === "ritual" ? "como ritual (10 minutos a mais, sem gastar espaço)" : "de graça, pela " + RNOME;
      msg(`<b>${esc(m.nome)}</b> conjurada: ${onde}.${extra}`);
      return `${onde}.${extra}`;
    }
  };
  document.addEventListener("click", e => {
    const x = e.target.closest("[data-cjx]");
    if (x && slotsEl && slotsEl.contains(x)) {
      const k = +x.dataset.cjx, h = st.conj[k]; if (!h) return;
      if (h.t === "c" && h.como === "espaco") st.usados[h.c] = Math.max(0, st.usados[h.c] - 1);
      if (h.t === "c" && h.como === "recnat") st.recNatMagia = false;
      if (h.t === "r") { st.usados[h.c] = Math.min(P.espacos[h.c], st.usados[h.c] + (h.n || 1)); if (h.fonte === "Pérola do Poder") st.perolaUsada = false; }
      st.conj.splice(k, 1); salvar(); pintarEspacos(); msg("Registro desfeito."); return;
    }
    const pb = e.target.closest("[data-per]");
    if (pb && slotsEl && slotsEl.contains(pb)) {
      const i = +pb.dataset.per; if (st.perolaUsada || st.usados[i] <= 0) return;
      st.usados[i]--; st.perolaUsada = true; st.conj.push({ t: "r", c: i, n: 1, fonte: "Pérola do Poder" });
      salvar(); pintarEspacos(); msg(`Pérola do Poder: recuperou um espaço de ${i + 1}º círculo. Volta ao amanhecer.`);
    }
  });
  const mortes = Array.from(document.querySelectorAll(".death .row"));
  function pintarMortes() {
    mortes.forEach((r, ri) => r.querySelectorAll(".dia").forEach((dm, j) => {
      const n = ri === 0 ? st.mortes.s : st.mortes.f;
      dm.classList.toggle("on", j < n);
    }));
  }
  // Captura antes do clique genérico da ficha, que só alterna e não salva.
  document.addEventListener("click", e => {
    const dm = e.target.closest(".dia"); if (!dm) return;
    const li = dm.dataset.slot != null ? +dm.dataset.slot : -1;
    if (li >= 0) {
      e.stopPropagation();
      if (dm.classList.contains("on")) { st.usados[li] = Math.min(P.espacos[li], st.usados[li] + 1); st.conj.push({ t: "c", c: li, circ: li + 1, nome: "Gasto sem magia registrada", como: "espaco" }); }
      else { st.usados[li] = Math.max(0, st.usados[li] - 1); st.conj.push({ t: "r", c: li, n: 1, fonte: "Ajuste manual" }); }
      salvar(); pintarEspacos();
      if (st.usados[li] === P.espacos[li]) {
        const maior = P.espacos.findIndex((n, k) => k > li && st.usados[k] < n);
        msg(`Acabaram os espaços de ${li + 1}º círculo.${maior >= 0 ? ` Ainda dá para conjurar a magia num espaço de ${maior + 1}º.` : ""}`);
      }
      return;
    }
    const mi = mortes.findIndex(r => r.contains(dm));
    if (mi >= 0) {
      e.stopPropagation();
      const j = Array.from(mortes[mi].querySelectorAll(".dia")).indexOf(dm);
      const k = mi === 0 ? "s" : "f";
      st.mortes[k] = j < st.mortes[k] ? j : j + 1;
      salvar(); pintarMortes();
      if (st.mortes.s === 3) msg("3 sucessos: fica Estável, com 0 PV.");
      if (st.mortes.f === 3) msg('<b class="bad">3 falhas: o personagem morre.</b>');
    }
  }, true);
  document.addEventListener("keydown", e => {
    if ((e.key === " " || e.key === "Enter") && e.target.closest && e.target.closest(".slots .dia[data-slot]")) { e.preventDefault(); e.target.click(); }
  });

  // ---------- Descansos ----------
  const rest = $("ferrRest");
  const usosForma = () => Array.from(document.querySelectorAll("#wsuses .dia:not(.on)"));
  const lista = arr => arr.length ? `<ul class="ferr-list">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";

  $("ferrCurto").addEventListener("click", () => {
    const livres = P.dadosVida - dvGastos();
    let recNat = "";
    if (P.recuperacaoNatural) {
      if (st.recNatUsada) recNat = `<p class="ferr-note">${RNOME} já usada desde o último Descanso Longo.</p>`;
      else if (st.usados.some(u => u > 0)) {
        const R = P.recuperacaoNatural;
        recNat = `<p><b>${RNOME}</b> (até ${R.teto} círculos no total, nenhum de 6º ou maior): escolha quantos espaços gastos recuperar.</p><div class="ferr-row">` +
          st.usados.map((u, i) => (u > 0 && i + 1 <= R.maiorCirculo) ? `<label class="ferr-num">${i + 1}º <select data-rn="${i}">${Array.from({ length: u + 1 }, (_, k) => `<option>${k}</option>`).join("")}</select></label>` : "").join("") + `</div><p class="ferr-note" id="rnCont" aria-live="polite">Escolhido: 0 de ${R.teto} círculos.</p>`;
      } else recNat = `<p class="ferr-note">${RNOME}: nenhum espaço gasto para recuperar agora.</p>`;
    }
    rest.hidden = false;
    rest.innerHTML = `<h4>Descanso Curto (1 hora)</h4>
      <p>Dados de Vida livres: <b>${livres}</b> (d${P.dadoVida} ${P.con >= 0 ? "+" : ""}${P.con} cada).</p>
      <div class="ferr-row">
        <label class="ferr-num">Gastar <input type="number" min="0" max="${livres}" value="0" id="rcN"> dados</label>
        <label class="ferr-num">Ou o total que você rolou (sem a Con) <input type="number" min="0" id="rcT" placeholder="rolar aqui"></label>
      </div>
      ${recNat}
      ${lista(P.lembretesCurto)}
      <div class="ferr-row"><button type="button" class="ferr-b good" id="rcOk">Terminar o Descanso Curto</button><button type="button" class="ferr-b" id="rcX">Cancelar</button></div>
      <p class="ferr-note">É interrompido se alguém rolar Iniciativa, se você conjurar magia que não seja truque ou sofrer dano. Interrompido, não dá benefício.</p>`;
    $("rcX").onclick = () => { rest.hidden = true; };
    const rnConta = () => {
      const c = $("rnCont"); if (!c) return;
      const teto = P.recuperacaoNatural.teto;
      const soma = Array.from(rest.querySelectorAll("[data-rn]")).reduce((a, x) => a + (+x.value) * (+x.dataset.rn + 1), 0);
      const passou = soma > teto;
      c.innerHTML = passou ? `<b style="color:#9c2a1d">Escolhido: ${soma} de ${teto} círculos: passou do limite.</b> Diminua a escolha (por exemplo, recupere só um dos espaços) ou deixe em 0 para descansar sem recuperar espaços.` : `Escolhido: ${soma} de ${teto} círculos.`;
      $("rcOk").disabled = passou; $("rcOk").style.opacity = passou ? ".5" : "";
    };
    rest.querySelectorAll("[data-rn]").forEach(x => x.addEventListener("change", rnConta));
    $("rcOk").onclick = () => {
      const out = [];
      let n = Math.max(0, Math.min(livres, parseInt($("rcN").value, 10) || 0));
      if (P.recuperacaoNatural && !st.recNatUsada) {
        const esc2 = Array.from(rest.querySelectorAll("[data-rn]")).map(s => ({ i: +s.dataset.rn, k: +s.value })).filter(x => x.k > 0);
        const soma = esc2.reduce((a, x) => a + x.k * (x.i + 1), 0);
        if (soma > P.recuperacaoNatural.teto) { msg(`${RNOME} passa do limite: ${soma} círculos de ${P.recuperacaoNatural.teto}. Ajuste a escolha.`); return; }
        if (esc2.length) {
          esc2.forEach(x => { st.usados[x.i] -= x.k; st.conj.push({ t: "r", c: x.i, n: x.k, fonte: RNOME }); });
          st.recNatUsada = true;
          out.push(RNOME + ": " + esc2.map(x => `${x.k} de ${x.i + 1}º`).join(", ") + ".");
        }
      }
      guardarHist();
      if (n > 0) {
        const manual = parseInt($("rcT").value, 10);
        let rol = [], tot;
        if (!isNaN(manual)) tot = manual + n * P.con;
        else { for (let i = 0; i < n; i++) rol.push(d(P.dadoVida)); tot = rol.reduce((a, b) => a + Math.max(1, b + P.con), 0); }
        const a = pvAtual(), novo = Math.min(P.pvMax, a + tot);
        gravar("hpc", novo); gravar("hdu", dvGastos() + n);
        out.push(`Dados de Vida: ${n}${rol.length ? ` (rolagens ${rol.join(", ")})` : ""}, +${tot} PV. PV: ${a} → ${novo}.`);
      }
      const f = usosForma();
      if (f.length) { f[0].click(); out.push("Forma Selvagem: 1 uso de volta."); }
      const fimEf = passar(600); if (fimEf) out.push(fimEf);
      salvar(); pintarEspacos(); pintarPv(); rest.hidden = true;
      msg("<b>Descanso Curto feito.</b> " + (out.join(" ") || "Nada a recuperar."));
    };
  });

  $("ferrLongo").addEventListener("click", () => {
    rest.hidden = false;
    rest.innerHTML = `<h4>Descanso Longo (8 horas)</h4>
      <p>Volta: todos os PV, todos os Dados de Vida e todos os espaços de magia; ${document.getElementById("wsuses") ? "os usos de Forma Selvagem; " : ""}Exaustão cai 1 nível; PV temporários e salvaguardas contra a morte zeram.</p>
      ${lista(P.lembretesLongo)}
      <div class="ferr-row"><button type="button" class="ferr-b good" id="rlOk">Terminar o Descanso Longo</button><button type="button" class="ferr-b" id="rlX">Cancelar</button></div>
      <p class="ferr-note">Precisa de pelo menos 1 PV para começar, e só pode começar outro 16 horas depois.</p>`;
    $("rlX").onclick = () => { rest.hidden = true; };
    $("rlOk").onclick = () => {
      guardarHist();
      gravar("hpc", P.pvMax); gravar("hpt", 0); gravar("hdu", 0);
      st.usados = P.espacos.map(() => 0); st.mortes = { s: 0, f: 0 }; st.recNatUsada = false; st.recNatMagia = false; st.perolaUsada = false; st.conj = [];
      st.ativos.forEach(a => ligar(a, false)); st.ativos = []; st.criaturas = []; { const mant = {}; (P.recursos || []).forEach(r => { if (r.manter && st.recursos && st.recursos[r.id]) mant[r.id] = st.recursos[r.id]; }); st.recursos = mant; }
      try { localStorage.removeItem("ficha-" + P.id + "-usos"); } catch (e) {}
      usosForma().forEach(x => x.click());
      const ex = document.getElementById("exhm"), exv = document.getElementById("exhv");
      let exTxt = "";
      if (ex && exv && +exv.textContent > 0) { ex.click(); exTxt = ` Exaustão agora ${exv.textContent}.`; }
      salvar(); pintarEspacos(); pintarMortes(); pintarPv(); rest.hidden = true;
      pintarAtivos(); pintarCriaturas(); pintarRecursos();
      msg(`<b>Descanso Longo feito.</b> PV ${P.pvMax}/${P.pvMax}, Dados de Vida, espaços (histórico de conjurações zerado), ${perolaMax ? "Pérola do Poder, " : ""}${document.getElementById("wsuses") ? "Forma Selvagem, " : ""}recursos completos. Efeitos e criaturas invocadas terminaram.${exTxt}`);
    };
  });

  // ---------- Efeitos ativos e Concentração ----------
  const concAtivo = () => st.ativos.find(a => a.conc);
  function ligar(a, on) { if (a.liga) { st.efeitos[a.liga] = on; const c = box.querySelector('[data-ef="' + a.liga + '"]'); if (c) c.checked = on; } }
  function encerrar(idx, motivo) {
    const a = st.ativos[idx]; if (!a) return "";
    st.ativos.splice(idx, 1); ligar(a, false);
    let extra = "";
    const ligadas = st.criaturas.filter(c => c.efeito && c.efeito === a.nome);
    if (ligadas.length) { st.criaturas = st.criaturas.filter(c => !(c.efeito && c.efeito === a.nome)); extra = " " + ligadas.map(c => c.nome).join(", ") + " desapareceu."; }
    salvar(); pintarAtivos(); pintarCriaturas();
    return `${a.nome} terminou${motivo ? " (" + motivo + ")" : ""}.${extra}`;
  }
  function ativar(nome, r, conc, liga) {
    let aviso = "";
    if (conc) { const i = st.ativos.findIndex(a => a.conc); if (i >= 0) aviso = " " + encerrar(i, "só dá para manter uma Concentração"); }
    const i2 = st.ativos.findIndex(a => a.nome === nome); if (i2 >= 0) st.ativos.splice(i2, 1);
    st.ativos.push({ nome, resta: r, total: r, conc, liga: liga || "" });
    ligar({ liga }, true); salvar(); pintarAtivos();
    return `${nome} ativado por ${durTxt(r)}${conc ? ", com Concentração" : ""}.${aviso}`;
  }
  function pintarAtivos() {
    const ul = $("efLista");
    const cAt = st.ativos.find(a => a.conc);
    if ($("efResumo")) $("efResumo").textContent = st.ativos.length ? `(${st.ativos.length})${cAt ? " · Concentração: " + cAt.nome : ""}` : "nenhum efeito";
    if (!st.ativos.length) { ul.innerHTML = '<li class="ferr-note">Nenhum efeito ativo.</li>'; return; }
    ul.innerHTML = st.ativos.map((a, i) => `<li${a.conc ? ' class="conc"' : ""}><b>${esc(a.nome)}</b>${a.conc ? ' <span class="ferr-tag">Concentração</span>' : ""} — resta ${durTxt(a.resta)}
      <span class="ferr-mini"><i style="width:${Math.max(0, Math.min(100, a.resta / a.total * 100))}%"></i></span>
      <button type="button" class="ferr-x" data-fim="${i}" aria-label="Encerrar ${esc(a.nome)}">×</button></li>`).join("");
  }
  function passar(r) {
    const fim = [];
    st.ativos.forEach(a => { a.resta -= r; });
    for (let i = st.ativos.length - 1; i >= 0; i--) if (st.ativos[i].resta <= 0) fim.push(encerrar(i, "a duração acabou"));
    salvar(); pintarAtivos();
    return fim.reverse().join(" ");
  }
  $("efAdd").addEventListener("click", () => {
    const e = (P.efeitosPreset || [])[+$("efPre").value]; if (!e || $("efPre").value === "") { msg("Escolha um efeito na lista."); return; }
    msg(ativar(e.nome, paraRodadas(e.dur), !!e.conc, e.liga));
  });
  $("efAdd2").addEventListener("click", () => {
    const nome = $("efNome").value.trim(), n = parseInt($("efN").value, 10);
    if (!nome || !(n > 0)) { msg("Digite o nome e a duração do efeito."); return; }
    msg(ativar(nome, paraRodadas({ [$("efU").value]: n }), $("efC").checked, ""));
    $("efNome").value = "";
  });
  box.querySelectorAll("[data-passa]").forEach(b => b.addEventListener("click", () => {
    const r = +b.dataset.passa, t = passar(r);
    msg(`Passou ${durTxt(r)}.${t ? " " + t : ""}`);
  }));
  $("efLista").addEventListener("click", e => { const b = e.target.closest("[data-fim]"); if (b) msg(encerrar(+b.dataset.fim, "encerrado")); });
  function posDano(v, novo) {
    const c = concAtivo(); if (!c) return;
    if (novo === 0) { $("ferrMsg").insertAdjacentHTML("beforeend", " " + encerrar(st.ativos.indexOf(c), "caiu a 0 PV e perdeu a Concentração")); return; }
    if (v <= 0) return;
    $("ferrMsg").insertAdjacentHTML("beforeend", ` <span class="ferr-conc">Concentração em <b>${esc(c.nome)}</b>: <button type="button" class="ferr-b good" data-cc="1">Passou no teste</button> <button type="button" class="ferr-b bad" data-cc="0">Falhou</button></span>`);
  }
  $("ferrMsg").addEventListener("click", e => {
    const b = e.target.closest("[data-cc]"); if (!b) return;
    const c = concAtivo();
    if (b.dataset.cc === "1") msg(c ? `Manteve a Concentração em ${esc(c.nome)}.` : "Manteve a Concentração.");
    else msg(c ? encerrar(st.ativos.indexOf(c), "perdeu a Concentração") : "Nenhuma Concentração ativa.");
  });
  const INCAP = ["incapacitado", "atordoado", "paralisado", "petrificado", "inconsciente"];
  function checarIncap() {
    try {
      const c = JSON.parse(localStorage.getItem(P.chaveCondicoes) || "null");
      if (c && c.on && INCAP.some(k => c.on[k]) && concAtivo()) msg(encerrar(st.ativos.indexOf(concAtivo()), "ficou Incapacitado e perdeu a Concentração"));
    } catch (e) {}
  }
  const cp = document.getElementById("condpick"); if (cp) cp.addEventListener("click", () => setTimeout(checarIncap, 0));

  // ---------- Criaturas invocadas ----------
  function invocar(c) {
    let extra = "";
    if (c.efeito && !st.ativos.some(a => a.nome === c.efeito)) {
      const e = c.efeitoDef || (P.efeitosPreset || []).find(x => x.nome === c.efeito);
      if (e) extra = " " + ativar(e.nome, paraRodadas(e.dur), !!e.conc, e.liga);
    }
    st.criaturas.push({ nome: c.nome, img: c.img || "", ca: c.ca, pvMax: c.pv, pv: c.pv, notas: c.notas || "", someNoLongo: !!c.someNoLongo, efeito: c.efeito || "", ficha: c.ficha || null, area: !!c.area });
    salvar(); pintarCriaturas();
    return `${c.nome} invocado.${extra}`;
  }
  function pintarCriaturas() {
    const el = $("crLista");
    $("crCont").textContent = st.criaturas.length ? "(" + st.criaturas.length + ")" : "";
    if (!st.criaturas.length) { el.innerHTML = '<p class="ferr-note">Nenhuma criatura invocada.</p>'; return; }
    el.innerHTML = st.criaturas.map((c, i) => {
      const cab = `<div class="ferr-card-h">${c.img ? `<img src="${esc(imgSrc(c.img))}" alt="" class="ferr-tok" onerror="this.remove()">` : ""}<b>${esc(c.nome)}</b><button type="button" class="ferr-x" data-crx="${i}" aria-label="Remover ${esc(c.nome)}">×</button></div>`;
      if (c.area) return `<div class="ferr-card ferr-area">${cab}${fichaHtml(c.ficha, true)}</div>`;
      const pct = Math.max(0, Math.min(100, c.pv / c.pvMax * 100));
      return `<div class="ferr-card${c.pv <= 0 ? " caida" : ""}">
        ${cab}
        <div>CA <b>${c.ca}</b> · PV <b>${c.pv}</b> / ${c.pvMax}</div>
        <span class="ferr-bar"><i style="width:${pct}%" class="${pct <= 25 ? "low" : pct <= 50 ? "mid" : ""}"></i></span>
        <div class="ferr-row"><input type="number" min="0" data-crv="${i}" aria-label="Valor para ${esc(c.nome)}" placeholder="0" style="width:70px">
          <button type="button" class="ferr-b bad" data-crd="${i}">Dano</button><button type="button" class="ferr-b good" data-crc="${i}">Cura</button></div>
        ${c.notas ? `<p class="ferr-note">${esc(c.notas)}</p>` : ""}
        ${c.ficha ? fichaHtml(c.ficha, false) : ""}
        ${c.pv <= 0 ? '<p class="bad">Com 0 PV: some (um familiar volta se for chamado de novo).</p>' : ""}
      </div>`;
    }).join("");
  }
  function fichaHtml(f, aberta) {
    if (!f) return "";
    const li = (t, a) => a && a.length ? `<h5>${t}</h5>` + a.map(([n, d]) => `<p><b>${esc(n)}.</b> ${esc(d)}</p>`).join("") : "";
    const lin = (t, v) => v ? `<p><b>${t}</b> ${esc(v)}</p>` : "";
    let h = `<p class="ferr-fi-tipo">${esc(f.tipo || "")}</p>`;
    if (f.area) h += li("Efeito", f.area);
    else {
      h += `<p><b>CA</b> ${f.ca} · <b>PV</b> ${f.pv} · <b>Deslocamento</b> ${esc(f.desl || "")}</p>`;
      if (f.atr) h += `<table class="ferr-atr"><tr>${f.atr.map(a => `<th>${a[0]}</th>`).join("")}</tr><tr>${f.atr.map(a => `<td>${a[1]} <small>(${a[2]})</small></td>`).join("")}</tr></table>`;
      h += lin("Perícias", f.pericias) + lin("Resistências", f.resist) + lin("Imunidades", f.imun) + lin("Sentidos", f.sentidos) + lin("Idiomas", f.idiomas);
      h += li("Traços", f.tracos) + li("Ações", f.acoes) + li("Ações bônus", f.bonus);
    }
    if (f.cabe) h += `<p class="ferr-note">${esc(f.cabe)}</p>`;
    if (f.regra) h += `<p class="ferr-note">${esc(f.regra)}</p>`;
    return `<details class="ferr-fi"${aberta ? " open" : ""}><summary>${aberta ? "Regras do efeito" : "Ficha completa"}</summary>${h}</details>`;
  }
  function crEscolha() {
    const x = CRLISTA[+$("crPre").value];
    const temF = x && x.tipo === "mag" && x.m.formas, temC = x && x.tipo === "mag";
    $("crFormaL").hidden = !temF; $("crCircL").hidden = !temC;
    if (temF) $("crForma").innerHTML = x.m.formas.map(([v, n]) => `<option value="${v}">${esc(n)}</option>`).join("");
    if (temC) { let o = ""; for (let k = x.m.circ; k <= maxCirc; k++) o += `<option value="${k}">${k}º</option>`; $("crCirc").innerHTML = o; }
  }
  $("crPre").addEventListener("change", crEscolha);
  $("crAdd").addEventListener("click", () => {
    const x = CRLISTA[+$("crPre").value]; if (!x || $("crPre").value === "") { msg("Escolha uma magia ou o familiar na lista."); return; }
    if (x.tipo === "fixo") { msg(invocar(x.c)); return; }
    if (x.tipo === "fam") { const f = x.f; msg(invocar({ nome: f.nome, img: f.img, ca: f.ca, pv: f.pv, someNoLongo: f.someNoLongo !== false, ficha: f })); return; }
    const m = x.m, c = +$("crCirc").value || m.circ, g = m.gerar(c, m.formas ? $("crForma").value : null);
    g.cabe = m.cabe;
    msg(invocar({ nome: g.nome, img: g.img, ca: g.ca, pv: g.pv, ficha: g, area: !!m.area, efeito: m.magia, efeitoDef: { nome: m.magia, dur: m.dur, conc: m.conc } }));
  });
  $("crAdd2").addEventListener("click", () => {
    const nome = $("crNome").value.trim(), ca = parseInt($("crCa").value, 10), pv = parseInt($("crPv").value, 10);
    if (!nome || !(pv > 0)) { msg("Digite o nome e os PV da criatura."); return; }
    msg(invocar({ nome, ca: isNaN(ca) ? 10 : ca, pv })); $("crNome").value = "";
  });
  $("crLista").addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.crx !== undefined) { const c = st.criaturas.splice(+t.dataset.crx, 1)[0]; salvar(); pintarCriaturas(); msg(`${esc(c.nome)} removido.`); return; }
    const i = t.dataset.crd !== undefined ? +t.dataset.crd : t.dataset.crc !== undefined ? +t.dataset.crc : -1; if (i < 0) return;
    const c = st.criaturas[i], v = parseInt($("crLista").querySelector(`[data-crv="${i}"]`).value, 10);
    if (!(v >= 0)) { msg("Digite o valor no cartão da criatura."); return; }
    if (t.dataset.crd !== undefined) { const a = c.pv; c.pv = Math.max(0, c.pv - v); msg(`${esc(c.nome)}: ${v} de dano, PV ${a} → ${c.pv}.${c.pv === 0 ? " Chegou a 0 PV e some." : ""}`); }
    else { const a = c.pv; c.pv = Math.min(c.pvMax, c.pv + v); msg(`${esc(c.nome)}: cura de ${v}, PV ${a} → ${c.pv}.`); }
    salvar(); pintarCriaturas();
  });

  // ---------- Recursos por Descanso Longo (Ataque de Sopro etc.) ----------
  if (!st.recursos) st.recursos = {};
  const recs = P.recursos || [];
  function pintarRecursos() {
    recs.forEach(r => {
      const el = document.getElementById("rec-" + r.id); if (!el) return;
      const gastos = st.recursos[r.id] || 0, livres = r.max - gastos;
      el.innerHTML = Array.from({ length: r.max }, (_, i) => `<i class="gem${i < livres ? " on" : ""}" role="checkbox" tabindex="0" aria-checked="${i < livres}" aria-label="${esc(r.nome)} ${i + 1}" title="${i < livres ? "Disponível: clique para gastar" : "Gasto: clique para recuperar"}"></i>`).join("") + `<span class="ferr-note">${livres}/${r.max}</span>`;
    });
  }
  recs.forEach(r => {
    const alvo = Array.from(document.querySelectorAll("section.page p b")).find(b => b.textContent.trim().indexOf(r.marcador) === 0);
    if (!alvo) return;
    const span = document.createElement("span"); span.className = "recgems"; span.id = "rec-" + r.id;
    alvo.parentNode.appendChild(span);
    const usar = g => { const on = g.classList.contains("on"); st.recursos[r.id] = Math.max(0, Math.min(r.max, (st.recursos[r.id] || 0) + (on ? 1 : -1))); salvar(); pintarRecursos(); };
    span.addEventListener("click", e => { const g = e.target.closest(".gem"); if (g) { e.stopPropagation(); usar(g); } });
    span.addEventListener("keydown", e => { const g = e.target.closest(".gem"); if (g && (e.key === " " || e.key === "Enter")) { e.preventDefault(); usar(g); } });
  });

  pintarPv(); pintarEspacos(); pintarMortes(); pintarAtivos(); pintarCriaturas(); pintarRecursos();
})();
