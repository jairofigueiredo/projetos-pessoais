// Página do Grimório: lista de magias com filtros, marcação de preparadas,
// contagem de limites e troca Metros | Pés. Lê window.GRIMORIO (pasta dados/).
(function () {
  "use strict";
  const G = window.GRIMORIO; if (!G) return;
  const KH = "grimorio-" + G.id + "-hoje", KU = "ficha-unidades";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let hoje = {}; try { hoje = JSON.parse(localStorage.getItem(KH) || "{}"); } catch (e) {}
  let un = "m"; try { un = localStorage.getItem(KU) === "ft" ? "ft" : "m"; } catch (e) {}
  let falas = {}; try { falas = JSON.parse(localStorage.getItem("ficha-" + G.id + "-falas") || "{}"); } catch (e) {}
  const fala = m => (m.nome in falas ? falas[m.nome] : m.palavras) || "";
  const salvar = () => { try { localStorage.setItem(KH, JSON.stringify(hoje)); } catch (e) {} };
  const fixa = m => /^Sempre preparada/.test(m.origem || "");
  const marcada = m => fixa(m) || (m.nome in hoje ? hoje[m.nome] : m.hoje);
  const t = v => (v && typeof v === "object" ? v[un] : v) || "";
  const ORD = { "Truque": 0, "1º": 1, "2º": 2, "3º": 3, "4º": 4, "5º": 5, "6º": 6, "7º": 7, "8º": 8, "9º": 9 };
  const contaLista = m => !m.origem || m.origem === "Lista do druida" || /^Livro de magias|^Truque de Mago/.test(m.origem);

  document.getElementById("gNome").textContent = "Grimório de " + G.nome;
  document.getElementById("gNotas").innerHTML = G.notas.map(n => `<li>${esc(n)}</li>`).join("");
  const circs = [...new Set(G.magias.map(m => m.circulo))].sort((a, b) => (ORD[a] ?? 99) - (ORD[b] ?? 99));
  document.getElementById("fCirc").innerHTML = '<option value="">Todos</option>' + circs.map(c => `<option>${esc(c)}</option>`).join("");

  const escs = [...new Set(G.magias.map(m => m.escola).filter(Boolean))].sort();
  if (document.getElementById("fEsc")) document.getElementById("fEsc").innerHTML = '<option value="">Todas</option>' + escs.map(c => `<option>${esc(c)}</option>`).join("");
  const F = { q: "", circ: "", esc: "", hoje: false, conc: false, rit: false, cura: false, toque: false };
  const passa = m => {
    if (F.circ && m.circulo !== F.circ) return false;
    if (F.esc && m.escola !== F.esc) return false;
    if (F.hoje && !marcada(m)) return false;
    if (F.conc && !m.conc) return false;
    if (F.rit && !m.ritual) return false;
    if (F.toque && t(m.alcance) !== "Toque") return false;
    if (F.cura && !/recupera[^.]*\b(PV|Pontos de Vida)\b|\bcura\b/i.test(t(m.efeito))) return false;
    if (F.q) { const q = F.q.toLowerCase(); if (!(m.nome + " " + t(m.efeito)).toLowerCase().includes(q)) return false; }
    return true;
  };

  function contagem() {
    const prep = G.magias.filter(m => marcada(m) && m.circulo !== "Truque" && contaLista(m)).length;
    const tru = G.magias.filter(m => marcada(m) && m.circulo === "Truque" && contaLista(m)).length;
    const ok = (n, l) => n > l ? `<span class="bad">${n} de ${l}: passou ${n - l}</span>` : n < l ? `${n} de ${l} (cabem mais ${l - n})` : `${n} de ${l} ✓`;
    document.getElementById("gCont").innerHTML = `<span><b>Preparadas:</b> ${ok(prep, G.limitePreparadas)}</span><span><b>Truques:</b> ${ok(tru, G.limiteTruques)}</span>` +
      (Object.keys(hoje).length ? `<button type="button" id="gReset" class="gb">Voltar ao padrão salvo no repositório</button>` : "");
    const r = document.getElementById("gReset"); if (r) r.onclick = () => { hoje = {}; salvar(); desenhar(); };
  }

  function desenhar() {
    const lista = G.magias.filter(passa);
    const grupos = {};
    lista.forEach(m => { (grupos[m.circulo] = grupos[m.circulo] || []).push(m); });
    const el = document.getElementById("gLista");
    if (!lista.length) { el.innerHTML = '<p class="nota">Nenhuma magia com esses filtros.</p>'; contagem(); return; }
    el.innerHTML = Object.keys(grupos).sort((a, b) => (ORD[a] ?? 99) - (ORD[b] ?? 99)).map(c => `<h2>${c === "Truque" ? "Truques" : c + " círculo"} <small>${grupos[c].length}</small></h2>` +
      grupos[c].map(m => {
        const i = G.magias.indexOf(m), badges = [m.conc ? "Concentração" : "", m.ritual ? "Ritual" : "", m.origem && !contaLista(m) ? m.origem : ""].filter(Boolean);
        return `<details class="sp${marcada(m) ? " on" : ""}">
          <summary><label class="ck" onclick="event.stopPropagation()"><input type="checkbox" data-i="${i}" ${marcada(m) ? "checked" : ""} ${fixa(m) ? "disabled title=\"Sempre preparada: não ocupa vaga\"" : ""} aria-label="Preparar ${esc(m.nome)}"></label>
            <span class="nm">${esc(m.nome)}</span><span class="mt">${m.escola ? esc(m.escola) + " · " : ""}${esc(m.tempo)} · ${esc(t(m.alcance))} · ${esc(m.duracao)}</span>
            ${badges.map(b => `<span class="tag">${esc(b)}</span>`).join("")}</summary>
          <div class="bd">
            <p>${esc(t(m.efeito))}</p>
            <dl>${m.escola ? `<dt>Escola</dt><dd>${esc(m.escola)}</dd>` : ""}<dt>Alvos</dt><dd>${esc(t(m.alvos))}</dd><dt>Componentes</dt><dd>${[m.v, m.s].filter(x => x && x !== "—").join(", ")}${m.m && m.m !== "—" ? ", M (" + esc(m.m) + ")" : ""}</dd>
            ${fala(m) ? `<dt>Fala</dt><dd><i>${esc(fala(m))}</i></dd>` : ""}<dt>Origem</dt><dd>${esc(m.origem)}</dd></dl>
          </div></details>`;
      }).join("")).join("");
    contagem();
  }

  document.getElementById("gLista").addEventListener("change", e => {
    const c = e.target.closest("input[data-i]"); if (!c) return;
    const m = G.magias[+c.dataset.i];
    if (c.checked === m.hoje) delete hoje[m.nome]; else hoje[m.nome] = c.checked;
    salvar(); c.closest(".sp").classList.toggle("on", c.checked); contagem();
  });
  const bind = (id, k, ev) => document.getElementById(id).addEventListener(ev || "change", e => { F[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value; desenhar(); });
  bind("fQ", "q", "input"); bind("fCirc", "circ"); if (document.getElementById("fEsc")) bind("fEsc", "esc"); bind("fHoje", "hoje"); bind("fConc", "conc"); bind("fRit", "rit"); bind("fCura", "cura"); bind("fToque", "toque");
  const pintaUn = () => document.querySelectorAll("[data-un]").forEach(b => b.setAttribute("aria-pressed", b.dataset.un === un ? "true" : "false"));
  document.querySelectorAll("[data-un]").forEach(b => b.addEventListener("click", () => { un = b.dataset.un; try { localStorage.setItem(KU, un); } catch (e) {} pintaUn(); desenhar(); }));
  document.getElementById("gTermos").innerHTML = G.termos.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("");
  pintaUn(); desenhar();
})();
