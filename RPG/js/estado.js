// Copiar e colar o estado da ficha (PV, usos, magias gastas, condições, cargas)
// entre navegadores ou entre a ficha do claude.ai e a do GitHub.
// Precisa de window.FICHA_ID (ex.: "ebenus") definido antes.
(function () {
  "use strict";
  const ID = window.FICHA_ID || (window.PERSONAGEM && window.PERSONAGEM.id);
  if (!ID) return;
  const prefixo = "ficha-" + ID;
  const extras = ["ficha-unidades", "grimorio-" + ID + "-hoje"];
  const chaves = () => {
    const out = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.indexOf(prefixo) === 0 || extras.includes(k))) out.push(k);
    }
    return out.sort();
  };
  const css = ".est{margin-bottom:12px}.est>summary{cursor:pointer;font:600 13px 'Barlow Condensed',sans-serif;text-transform:uppercase}" +
    ".est textarea{width:100%;min-height:90px;font:12px ui-monospace,monospace;border:1.5px solid var(--ink,#222);border-radius:6px;padding:6px;box-sizing:border-box}" +
    ".est .row{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}.est button{border:1.5px solid var(--ink,#222);background:#fff;border-radius:6px;padding:6px 12px;font:600 13px 'Barlow Condensed',sans-serif;text-transform:uppercase;cursor:pointer}" +
    ".est p{margin:6px 0;font-size:13px}";
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const box = document.createElement("details");
  box.className = "b est";
  box.innerHTML = `<summary>Copiar ou colar o estado da ficha</summary>
    <p>Leva PV, usos de Forma Selvagem, magias e espaços gastos, condições, efeitos e cargas de um navegador para outro (por exemplo, da ficha do claude.ai para a do GitHub).</p>
    <div class="row"><button type="button" data-a="gerar">Gerar código do estado atual</button><button type="button" data-a="copiar">Copiar código</button><button type="button" data-a="colar">Aplicar código colado</button></div>
    <textarea aria-label="Código do estado da ficha" placeholder="O código aparece aqui. Para levar o estado para outra ficha, cole o código aqui e toque em Aplicar."></textarea>
    <p class="est-msg" aria-live="polite"></p>`;
  const ancora = document.querySelector("section.page");
  ancora.parentNode.insertBefore(box, ancora);
  const ta = box.querySelector("textarea"), out = box.querySelector(".est-msg");
  box.addEventListener("click", e => { try { acao(e); } catch (err) { out.textContent = "O navegador não deixou ler o armazenamento desta página."; } });
  function acao(e) {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.a === "gerar" || (b.dataset.a === "copiar" && !ta.value.trim())) {
      const dados = {}; chaves().forEach(k => { dados[k] = localStorage.getItem(k); });
      ta.value = JSON.stringify({ ficha: ID, data: new Date().toISOString(), dados });
      out.textContent = `Código gerado com ${Object.keys(dados).length} itens salvos.`;
      if (b.dataset.a === "gerar") { ta.select(); return; }
    }
    if (b.dataset.a === "copiar") {
      ta.select();
      const ok = () => { out.textContent = "Código copiado. Agora cole na outra ficha e toque em Aplicar."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(ok, () => { out.textContent = "Não consegui copiar sozinho: o código já está selecionado, copie com Ctrl+C (ou segure e copie no celular)."; });
      else out.textContent = "Copie o código selecionado com Ctrl+C (ou segure e copie no celular).";
      return;
    }
    if (b.dataset.a === "colar") {
      let obj;
      try { obj = JSON.parse(ta.value.trim()); } catch (err) { out.textContent = "O código colado não é válido. Gere de novo na outra ficha e copie tudo."; return; }
      if (!obj || obj.ficha !== ID || !obj.dados) { out.textContent = `Esse código não é da ficha de ${ID}.`; return; }
      Object.keys(obj.dados).forEach(k => { if (k.indexOf(prefixo) === 0 || extras.includes(k)) localStorage.setItem(k, obj.dados[k]); });
      out.textContent = "Estado aplicado. Recarregando a ficha…";
      setTimeout(() => location.reload(), 600);
    }
  }
})();
