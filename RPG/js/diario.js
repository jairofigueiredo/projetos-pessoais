// Diário: índice clicável dos subtítulos e visualizador do mapa com zoom.
(function () {
  "use strict";
  const ready = f => document.readyState !== "loading" ? f() : document.addEventListener("DOMContentLoaded", f);
  const slug = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  ready(() => {
    // ---------- Índice ----------
    const hs = Array.from(document.querySelectorAll("h2, h3")).filter(h => !h.closest(".grupo, .rpg-indice"));
    if (hs.length) {
      hs.forEach((h, i) => { if (!h.id) h.id = slug(h.textContent) || "secao-" + i; });
      const links = hs.map(h => `<a href="#${h.id}" class="ri-${h.tagName.toLowerCase()}">${h.textContent.replace(/</g, "&lt;")}</a>`).join("");
      const wide = window.matchMedia("(min-width:1100px)").matches;
      const nav = document.createElement(wide ? "nav" : "details");
      nav.className = "rpg-indice"; nav.setAttribute("aria-label", "Índice do diário");
      nav.innerHTML = wide ? `<div class="ri-cab"><span>Índice</span><button type="button" aria-label="Esconder o índice" title="Esconder o índice">←</button></div>${links}` : `<summary>Índice</summary>${links}`;
      const h1 = document.querySelector("h1");
      if (wide) {
        document.body.appendChild(nav);
        const abrir = document.createElement("button"); abrir.type = "button"; abrir.className = "ri-abrir"; abrir.textContent = "☰ Índice";
        document.body.appendChild(abrir);
        let fechado = false; try { fechado = localStorage.getItem("diario-indice") === "fechado"; } catch (e) {}
        const aplica = () => { document.body.classList.toggle("ri-fechado", fechado); try { localStorage.setItem("diario-indice", fechado ? "fechado" : "aberto"); } catch (e) {} };
        nav.querySelector(".ri-cab button").addEventListener("click", () => { fechado = true; aplica(); });
        abrir.addEventListener("click", () => { fechado = false; aplica(); });
        aplica();
      } else if (h1) h1.insertAdjacentElement("afterend", nav); else document.body.prepend(nav);
      const as = Array.from(nav.querySelectorAll("a"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(es => {
          es.forEach(e => {
            if (!e.isIntersecting) return;
            as.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
            const idx = hs.indexOf(e.target); let pai = idx;
            while (pai > 0 && hs[pai].tagName !== "H2") pai--;
            as.forEach((a, k) => { if (a.classList.contains("ri-h3")) { let q = k; while (q > 0 && hs[q].tagName !== "H2") q--; a.classList.toggle("mostra", q === pai); } });
          });
        }, { rootMargin: "0px 0px -70% 0px" });
        hs.forEach(h => io.observe(h));
      }
    }
    // ---------- Mapa com zoom ----------
    document.querySelectorAll(".mapa a").forEach(a => a.addEventListener("click", e => { e.preventDefault(); abrir(a.getAttribute("href"), a.querySelector("img").alt); }));
    function abrir(src, alt) {
      const v = document.createElement("div");
      v.className = "zoomv"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Mapa ampliado");
      v.innerHTML = `<img alt="${alt.replace(/"/g, "&quot;")}"><div class="zb"><button type="button" data-z="out" aria-label="Diminuir zoom">−</button><button type="button" data-z="fit" aria-label="Ajustar à tela">⤢</button><button type="button" data-z="in" aria-label="Aumentar zoom">+</button><button type="button" data-z="x" aria-label="Fechar">✕</button></div><div class="zh">Roda do mouse ou pinça para zoom · arraste para mover · Esc fecha</div>`;
      document.body.appendChild(v);
      const img = v.querySelector("img"), antes = document.activeElement;
      let s = 1, x = 0, y = 0, min = 0.2;
      const pinta = () => { img.style.transform = `translate(${x}px,${y}px) scale(${s})`; };
      const ajustar = () => { const W = innerWidth, H = innerHeight; s = min = Math.min(W / img.naturalWidth, H / img.naturalHeight) * 0.95; x = (W - img.naturalWidth * s) / 2; y = (H - img.naturalHeight * s) / 2; pinta(); };
      const zoom = (f, cx, cy) => { const ns = Math.max(min, Math.min(6, s * f)); cx = cx ?? innerWidth / 2; cy = cy ?? innerHeight / 2; x = cx - (cx - x) * (ns / s); y = cy - (cy - y) * (ns / s); s = ns; pinta(); };
      img.onload = ajustar; img.src = src;
      const fechar = () => { v.remove(); document.removeEventListener("keydown", tecla); if (antes) antes.focus(); };
      const tecla = e => { if (e.key === "Escape") fechar(); if (e.key === "+" || e.key === "=") zoom(1.25); if (e.key === "-") zoom(0.8); };
      document.addEventListener("keydown", tecla);
      v.querySelector(".zb").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const z = b.dataset.z; if (z === "in") zoom(1.25); else if (z === "out") zoom(0.8); else if (z === "fit") ajustar(); else fechar(); });
      v.addEventListener("wheel", e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 0.87, e.clientX, e.clientY); }, { passive: false });
      const pts = new Map(); let last = null, dist0 = 0;
      v.addEventListener("pointerdown", e => { if (e.target.closest(".zb")) return; v.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); img.classList.add("drag"); last = { x: e.clientX, y: e.clientY }; if (pts.size === 2) { const [a, b] = [...pts.values()]; dist0 = Math.hypot(a.x - b.x, a.y - b.y); } });
      v.addEventListener("pointermove", e => {
        if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (dist0) zoom(d / dist0, (a.x + b.x) / 2, (a.y + b.y) / 2); dist0 = d; return; }
        x += e.clientX - last.x; y += e.clientY - last.y; last = { x: e.clientX, y: e.clientY }; pinta();
      });
      const solta = e => { pts.delete(e.pointerId); if (!pts.size) img.classList.remove("drag"); dist0 = 0; const r = [...pts.values()][0]; if (r) last = r; };
      v.addEventListener("pointerup", solta); v.addEventListener("pointercancel", solta);
      v.querySelector('[data-z="x"]').focus();
    }
  });
})();
