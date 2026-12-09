/* ==========================================================================
   PORTADA â€” pestaÃ±as del CV, avance del cuaderno y filtros de proyectos
   ========================================================================== */
(() => {
  const TOTAL_SEMANAS = 16;
  const RUTA = "cuaderno/semanas/semana-";

  /* Una lÃ­nea por semana terminada: t = tÃ­tulo, d = detalle (pestaÃ±a "En el curso"), r = reflexiÃ³n breve.
     El avance (n de 16) se calcula solo: cuenta los archivos semana-NN.html que ya no tienen textos "[Escribe aquÃ­â€¦]". */
  const SEMANAS = [
    { t: "Fundamentos del desarrollo web", d: "PeticiÃ³n web, estÃ¡ndares, Git y GitHub, hosting", r: "<strong>Fundamentos.</strong> EntendÃ­ el recorrido de una peticiÃ³n web y por quÃ© importan los estÃ¡ndares, Git y el hosting." },
    { t: "Requerimientos y HTML5/CSS3", d: "ElicitaciÃ³n, pÃ¡gina responsiva y validaciÃ³n", r: "<strong>Requerimientos y HTML5.</strong> AprendÃ­ que un requerimiento debe poder medirse y que una pÃ¡gina accesible se valida con herramientas." },
    { t: "Bootstrap y Tailwind", d: "Grilla, componentes y formularios", r: "<strong>Frameworks CSS.</strong> AprendÃ­ a combinar Bootstrap y Tailwind sin que se pisen." },
    { t: "DOM, closures y Canvas", d: "Ruleta, sorteo y simulador orbital", r: "<strong>DOM y Canvas.</strong> AprendÃ­ a guardar estado con closures y a animar con requestAnimationFrame." },
    { t: "React y su entorno", d: "Tres proyectos con Create React App, Vite y Next.js, y Huancayo Explorer", r: "<strong>React.</strong> ComprendÃ­ la diferencia entre librerÃ­a y framework y cÃ³mo cada herramienta organiza un proyecto. DespuÃ©s construÃ­ Huancayo Explorer con Vite: componentes con props y children, CSS Modules frente a estilos inline y global, y la comprobaciÃ³n de que en CSR el div root llega vacÃ­o al navegador." },
    { t: "Componentes, routing y APIs en React", d: "JSX, props, React Router, axios y Minimarket Fresco", r: "<strong>Componentes y APIs.</strong> AprendÃ­ a pasar datos con props y children, a crear rutas con React Router y a consumir una API con axios y async/await." },
    { t: "React Hooks y estado complejo", d: "Examen parcial, Sabores del PerÃº y Dashboard de tareas", r: "<strong>React Hooks.</strong> AprendÃ­ a controlar cuÃ¡ndo renderiza React, a limpiar los efectos con AbortController y clearInterval, a repartir el estado con useContext y useReducer, y a memoizar solo lo que el Profiler demuestra que mejora." },
    null,
    { t: "Backend web: PHP y JSP", d: "Apache, Tomcat, ciclo HTTP, sesiones y registro de contacto", r: "<strong>Backend.</strong> ComprendÃ­ cÃ³mo se atiende una peticiÃ³n en el servidor, la diferencia entre el ciclo de vida de PHP y el de JSP, y por quÃ© hay que validar en el servidor y escapar la salida." },
    { t: "Python, POO y API REST con Node.js", d: "GestiÃ³n de productos en Python, y TechParts Admin con Express y MySQL", r: "<strong>Python y backend.</strong> AprendÃ­ a diseÃ±ar clases con herencia y mixins, a validar con @property y a crear excepciones propias. TambiÃ©n a armar una API REST con Express y MySQL usando pool de conexiones, consultas preparadas y los cÃ³digos de estado correctos." },
    { t: "IntroducciÃ³n a Django", d: "Arquitecturas backend, MTV, rutas, vistas, plantillas, modelos y TechDrop", r: "<strong>Django.</strong> AprendÃ­ el patrÃ³n MTV: rutas con include(), vistas FBV y CBV, plantillas con herencia y modelos con el ORM, migraciones y QuerySets lazy, y a dejar la lÃ³gica de las consultas en el modelo." },
    { t: "Formularios, middleware y seguridad en Django", d: "ModelForm, Django Admin, middleware, sesiones, CSRF, roles y BioStock", r: "<strong>Seguridad en Django.</strong> AprendÃ­ a validar en tres niveles (campo, formulario y modelo), a medir cada peticiÃ³n con un middleware propio y a proteger sesiones y permisos por rol." },
    { t: "APIs REST con DRF y Spring Boot", d: "Serializers, ViewSets, paginaciÃ³n, filtros, CORS/CSRF, OpenAPI y AgroMantaro", r: "<strong>APIs REST.</strong> AprendÃ­ a diseÃ±ar una API completa con Django REST Framework (HATEOAS, filtros, throttling, CORS/CSRF y OpenAPI), a bloquear filas para no vender dos veces el Ãºltimo lote y a exponer un CRUD con Spring Boot y JPA." },
    { t: "Docker, microservicios y Kubernetes", d: "Multi-stage builds, Docker Compose, JWT entre servicios, TechStock y SecurityWanka", r: "<strong>Contenedores y microservicios.</strong> Aprendí a contenerizar Django con Dockerfiles multi-stage y usuario sin privilegios, a orquestar servicios con Docker Compose y health checks reales, y a separar un sistema en microservicios con JWT, ConfigMap/Secret y despliegue en Kubernetes con escalado sin downtime." },
  ];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. PestaÃ±as del CV (WAI-ARIA, con flechas) ---------- */
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
    const select = (i, focus) => {
      tabs.forEach((t, k) => {
        const on = k === i;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        const n = tabs.length;
        const go = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
        if (go !== undefined) { e.preventDefault(); select(go, true); }
      });
    });
    select(0);
  });

  /* ---------- 2. BotÃ³n "Descargar CV": solo aparece si el PDF existe ---------- */
  const cvBtn = document.getElementById("cv-download");
  if (cvBtn) {
    fetch(cvBtn.getAttribute("href"), { method: "HEAD" })
      .then((r) => { if (r.ok) cvBtn.hidden = false; })
      .catch(() => {});
  }

  /* ---------- 3. Avance del cuaderno (se calcula solo) ---------- */
  const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");

  /* Una semana cuenta como completa si su archivo existe y no conserva textos de plantilla */
  const detectar = async () => {
    const res = await Promise.all(Array.from({ length: TOTAL_SEMANAS }, (_, i) =>
      fetch(RUTA + pad(i + 1) + ".html", { cache: "no-cache" })
        .then((r) => (r.ok ? r.text() : null)).catch(() => undefined)));
    if (res.some((x) => x === undefined)) return null;          // sin servidor (file://): se usa la lista SEMANAS
    return res.map((t) => t !== null && !t.includes("[Escribe aquÃ­") && !t.includes("[Describe aquÃ­"));
  };

  const pintar = (hechas) => {
    const total = hechas.filter(Boolean).length;
    const pct = Math.round((total / TOTAL_SEMANAS) * 100);

    const nb = document.getElementById("nb-grid");
    if (nb) {
      nb.textContent = "";
      hechas.forEach((done, i) => {
        const n = i + 1;
        const a = document.createElement(done ? "a" : "span");
        a.className = "nb-wk" + (done ? " is-done" : "");
        if (done) a.href = "cuaderno.html#semana-" + n; else a.setAttribute("aria-disabled", "true");
        a.innerHTML = n + "<small>" + (done ? "completa" : "pendiente") + "</small>";
        a.setAttribute("aria-label", "Semana " + n + (done ? ", completa" : ", pendiente"));
        nb.appendChild(a);
      });
      document.getElementById("nb-done").textContent = total;
      document.getElementById("nb-total").textContent = "de " + TOTAL_SEMANAS + " semanas Â· " + pct + "%";
      const bar = document.querySelector(".nb-bar");
      bar.setAttribute("aria-valuenow", String(pct));
      const fill = bar.firstElementChild;
      if (reduced) fill.style.width = pct + "%";
      else new IntersectionObserver((es, ob) => es.forEach((e) => { if (e.isIntersecting) { fill.style.width = pct + "%"; ob.disconnect(); } }), { threshold: 0.4 }).observe(bar);
    }

    document.querySelectorAll("[data-sem-total]").forEach((el) => { el.textContent = total; });

    /* PestaÃ±a "En el curso" y "ReflexiÃ³n por semana": una fila por cada semana completa */
    const cv = document.querySelector(".cv-weeks");
    const rf = document.querySelector(".reflect-weeks ol");
    if (cv) cv.textContent = "";
    if (rf) rf.textContent = "";
    hechas.forEach((done, i) => {
      const n = i + 1, w = SEMANAS[i];
      if (!done || !w) return;
      if (cv) cv.insertAdjacentHTML("beforeend", '<li><a href="cuaderno.html#semana-' + n + '"><span class="wk">' + n + '</span><span><strong>' + esc(w.t) + '</strong><small>' + esc(w.d) + '</small></span><span class="ok">âœ“</span></a></li>');
      if (rf) rf.insertAdjacentHTML("beforeend", '<li><span class="wk">' + n + '</span><p>' + w.r + ' <a href="cuaderno.html#semana-' + n + '">Leer â†’</a></p></li>');
    });
  };

  const lista = (n) => Array.from({ length: TOTAL_SEMANAS }, (_, i) => i < n);
  pintar(lista(SEMANAS.length));                                   // valor inicial (tambiÃ©n sirve sin servidor)
  detectar().then((h) => { if (h) pintar(h); });

  /* ---------- 4. Filtros de proyectos ---------- */
  const filters = document.querySelector(".proj-filters");
  if (filters) {
    const cards = [...document.querySelectorAll(".projects-grid .project-card")];
    filters.querySelectorAll(".proj-filter").forEach((btn) => {
      const cat = btn.dataset.cat;
      btn.querySelector("span").textContent = cat === "todos" ? cards.length : cards.filter((c) => c.dataset.cat === cat).length;
      btn.addEventListener("click", () => {
        filters.querySelectorAll(".proj-filter").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        cards.forEach((c) => { c.hidden = !(cat === "todos" || c.dataset.cat === cat); });
        const live = document.getElementById("proj-live");
        if (live) live.textContent = cards.filter((c) => !c.hidden).length + " proyectos mostrados";
      });
    });
  }
})();