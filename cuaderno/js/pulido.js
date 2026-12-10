/* ==========================================================================
   CUADERNO — pulido: contador animado en el resumen superior
   Se carga al final (después de progreso/semanas/vista/paginador, vía
   cargar.js), cuando los .sum-card ya existen en el DOM.
   Los números "16", "39/48", "81%" no tenían ninguna animación; acá se
   cuenta desde 0 hasta el valor real la primera vez que el resumen entra
   en pantalla, sin tocar nada de lo que semanas.js ya calcula.
   ========================================================================== */
(() => {
  const isReduced = () => {
    const m = document.documentElement.getAttribute("data-motion");
    return m === "reduce" || (m !== "full" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  const cards = [...document.querySelectorAll(".sum-card strong")];
  if (!cards.length) return;

  const animar = (el) => {
    const texto = el.textContent.trim();
    // Captura el primer número (la meta) y conserva el resto tal cual
    // ("39/48" -> cuenta hasta 39, deja "/48"; "81%" -> cuenta hasta 81, deja "%").
    const m = texto.match(/^(\d+)(.*)$/);
    if (!m) return;
    const meta = parseInt(m[1], 10);
    const resto = m[2];
    if (isReduced() || !meta) { el.textContent = texto; return; }

    const dur = 900;
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min(1, (ahora - inicio) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(meta * ease) + resto;
      if (t < 1) requestAnimationFrame(paso);
      else el.textContent = texto;
    };
    requestAnimationFrame(paso);
  };

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animar(entry.target);
        o.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    cards.forEach((c) => obs.observe(c));
  } else {
    cards.forEach(animar);
  }
})();
