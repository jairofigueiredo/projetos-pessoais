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

  let st = { usados: P.espacos.map(() => 0), mortes: { s: 0, f: 0 }, efeitos: {}, recNatUsada: false, hist: [] };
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
  estilo.textContent = "\n.ferr{margin-bottom:12px}\n.ferr-top{display:flex;align-items:center;gap:14px;flex-wrap:wrap}\n.ferr-pv{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:15px}\n.ferr-pv b{font-size:20px}\n.ferr-temp{color:#1f5f8b;font-weight:600}\n.ferr-bar{display:inline-block;width:160px;height:10px;border:1.5px solid var(--ink);border-radius:6px;overflow:hidden;background:#fff}\n.ferr-bar i{display:block;height:100%;background:#2f7a44}\n.ferr-bar i.mid{background:#b7862a}.ferr-bar i.low{background:#9b2c1c}\n.ferr-row{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;margin-top:8px}\n.ferr-num{display:flex;flex-direction:column;gap:2px;font:600 12px \"Barlow Condensed\",sans-serif;text-transform:uppercase}\n.ferr-num input,.ferr-num select{font:15px \"Barlow\",sans-serif;padding:4px 6px;border:1.5px solid var(--ink);border-radius:6px;background:#fff;min-width:70px}\n.ferr-num input{width:90px}\n.ferr-b{border:1.5px solid var(--ink);background:#fff;color:var(--ink);border-radius:6px;padding:6px 12px;font:600 13px \"Barlow Condensed\",sans-serif;text-transform:uppercase;cursor:pointer}\n.ferr-b.bad{background:#9b2c1c;border-color:#9b2c1c;color:#fff}\n.ferr-b.good{background:#2f7a44;border-color:#2f7a44;color:#fff}\n.ferr-b:focus-visible,.ferr-num input:focus-visible,.ferr-num select:focus-visible{outline:2px solid #1f5f8b;outline-offset:2px}\n.ferr-tog{font-size:14px;display:flex;align-items:center;gap:4px}\n.ferr-note{font-size:13px;color:var(--soft)}\n.ferr-msg{margin:8px 0 0;font-size:14px;min-height:1em}\n.ferr .bad{color:#9b2c1c}\n.ferr-b.bad{color:#fff}\n.ferr-slots{font-size:14px}\n.ferr-rest{margin-top:10px;padding:10px 12px;border:1.5px dashed var(--ink);border-radius:8px;background:#fafaf7}\n.ferr-rest h4{margin:0 0 6px;font:700 15px \"Barlow Condensed\",sans-serif;text-transform:uppercase}\n.ferr-rest p{margin:6px 0}\n.ferr-list{margin:6px 0;padding-left:18px;font-size:14px}\n.slots .dia{cursor:pointer}\n";
  document.head.appendChild(estilo);

  // ---------- Painel ----------
  const box = document.createElement("section");
  box.className = "b ferr";
  box.setAttribute("aria-label", "Pontos de vida e descanso");
  const efeitosHtml = P.efeitos.map(e => `<label class="ferr-tog"><input type="checkbox" data-ef="${e.id}"> ${esc(e.nome)}</label>`).join("");
  box.innerHTML = `
    <div class="ferr-top">
      <span class="t" style="display:inline">Pontos de vida e descanso</span>
      <div class="ferr-pv" id="ferrPv"></div>
    </div>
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
    <div class="ferr-row">
      <button type="button" class="ferr-b" id="ferrCurto">Descanso Curto</button>
      <button type="button" class="ferr-b" id="ferrLongo">Descanso Longo</button>
    </div>
    <div class="ferr-rest" id="ferrRest" hidden></div>`;
  const ancora = document.getElementById("condbar") || document.querySelector("section.page");
  ancora.parentNode.insertBefore(box, ancora.nextSibling && ancora.id === "condbar" ? ancora.nextSibling : ancora);
  const $ = id => document.getElementById(id);

  const msg = html => { $("ferrMsg").innerHTML = html; };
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
    msg(txt); pintarPv();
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

  // ---------- Espaços de magia (página 2) e salvaguardas contra a morte ----------
  const linhas = Array.from(document.querySelectorAll(".slots > div")).slice(0, P.espacos.length);
  function pintarEspacos() {
    linhas.forEach((ln, i) => {
      ln.querySelectorAll(".dia").forEach((dm, j) => {
        dm.classList.toggle("on", j < st.usados[i]);
        dm.setAttribute("role", "checkbox"); dm.setAttribute("tabindex", "0");
        dm.setAttribute("aria-checked", j < st.usados[i] ? "true" : "false");
        dm.setAttribute("aria-label", `Espaço de ${i + 1}º círculo ${j + 1}`);
      });
    });
    $("ferrSlots").innerHTML = "Espaços livres: " + P.espacos.map((n, i) => {
      const livre = n - st.usados[i];
      return `<span class="${livre ? "" : "bad"}">${i + 1}º ${livre}/${n}</span>`;
    }).join(" · ");
  }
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
    const li = linhas.findIndex(l => l.contains(dm));
    if (li >= 0) {
      e.stopPropagation();
      const j = Array.from(linhas[li].querySelectorAll(".dia")).indexOf(dm);
      st.usados[li] = j < st.usados[li] ? j : j + 1;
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
    if ((e.key === " " || e.key === "Enter") && e.target.closest && e.target.closest(".slots .dia")) { e.preventDefault(); e.target.click(); }
  });

  // ---------- Descansos ----------
  const rest = $("ferrRest");
  const usosForma = () => Array.from(document.querySelectorAll("#wsuses .dia.on"));
  const lista = arr => arr.length ? `<ul class="ferr-list">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";

  $("ferrCurto").addEventListener("click", () => {
    const livres = P.dadosVida - dvGastos();
    let recNat = "";
    if (P.recuperacaoNatural) {
      if (st.recNatUsada) recNat = `<p class="ferr-note">Recuperação Natural já usada desde o último Descanso Longo.</p>`;
      else if (st.usados.some(u => u > 0)) {
        const R = P.recuperacaoNatural;
        recNat = `<p><b>Recuperação Natural</b> (até ${R.teto} círculos no total, nenhum de 6º ou maior): escolha quantos espaços gastos recuperar.</p><div class="ferr-row">` +
          st.usados.map((u, i) => (u > 0 && i + 1 <= R.maiorCirculo) ? `<label class="ferr-num">${i + 1}º <select data-rn="${i}">${Array.from({ length: u + 1 }, (_, k) => `<option>${k}</option>`).join("")}</select></label>` : "").join("") + `</div>`;
      } else recNat = `<p class="ferr-note">Recuperação Natural: nenhum espaço gasto para recuperar agora.</p>`;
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
    $("rcOk").onclick = () => {
      const out = [];
      let n = Math.max(0, Math.min(livres, parseInt($("rcN").value, 10) || 0));
      if (P.recuperacaoNatural && !st.recNatUsada) {
        const esc2 = Array.from(rest.querySelectorAll("[data-rn]")).map(s => ({ i: +s.dataset.rn, k: +s.value })).filter(x => x.k > 0);
        const soma = esc2.reduce((a, x) => a + x.k * (x.i + 1), 0);
        if (soma > P.recuperacaoNatural.teto) { msg(`A Recuperação Natural passa do limite: ${soma} círculos de ${P.recuperacaoNatural.teto}. Ajuste a escolha.`); return; }
        if (esc2.length) {
          esc2.forEach(x => { st.usados[x.i] -= x.k; });
          st.recNatUsada = true;
          out.push("Recuperação Natural: " + esc2.map(x => `${x.k} de ${x.i + 1}º`).join(", ") + ".");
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
      salvar(); pintarEspacos(); pintarPv(); rest.hidden = true;
      msg("<b>Descanso Curto feito.</b> " + (out.join(" ") || "Nada a recuperar."));
    };
  });

  $("ferrLongo").addEventListener("click", () => {
    rest.hidden = false;
    rest.innerHTML = `<h4>Descanso Longo (8 horas)</h4>
      <p>Volta: todos os PV, todos os Dados de Vida e todos os espaços de magia; os usos de Forma Selvagem; Exaustão cai 1 nível; PV temporários e salvaguardas contra a morte zeram.</p>
      ${lista(P.lembretesLongo)}
      <div class="ferr-row"><button type="button" class="ferr-b good" id="rlOk">Terminar o Descanso Longo</button><button type="button" class="ferr-b" id="rlX">Cancelar</button></div>
      <p class="ferr-note">Precisa de pelo menos 1 PV para começar, e só pode começar outro 16 horas depois.</p>`;
    $("rlX").onclick = () => { rest.hidden = true; };
    $("rlOk").onclick = () => {
      guardarHist();
      gravar("hpc", P.pvMax); gravar("hpt", 0); gravar("hdu", 0);
      st.usados = P.espacos.map(() => 0); st.mortes = { s: 0, f: 0 }; st.recNatUsada = false;
      usosForma().forEach(x => x.click());
      const ex = document.getElementById("exhm"), exv = document.getElementById("exhv");
      let exTxt = "";
      if (ex && exv && +exv.textContent > 0) { ex.click(); exTxt = ` Exaustão agora ${exv.textContent}.`; }
      salvar(); pintarEspacos(); pintarMortes(); pintarPv(); rest.hidden = true;
      msg(`<b>Descanso Longo feito.</b> PV ${P.pvMax}/${P.pvMax}, Dados de Vida, espaços e Forma Selvagem completos.${exTxt}`);
    };
  });

  pintarPv(); pintarEspacos(); pintarMortes();
})();
