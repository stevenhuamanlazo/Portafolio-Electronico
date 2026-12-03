/* Pulido de la portada: "ver todos" en proyectos y contador del acordeón de reflexión. */
(() => {
  const grid = document.getElementById("projects-grid");
  if (grid) {
    const total = grid.querySelectorAll(".project-card").length;
    const wrap = document.createElement("div");
    wrap.className = "proj-more-wrap";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-outline-circle";
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "Ver los " + total + " proyectos";
    wrap.appendChild(btn);
    grid.insertAdjacentElement("afterend", wrap);

    btn.addEventListener("click", () => {
      const abierto = grid.classList.toggle("is-collapsed") === false;
      btn.setAttribute("aria-expanded", String(abierto));
      btn.textContent = abierto ? "Mostrar menos" : "Ver los " + total + " proyectos";
    });

    // Con un filtro activo se muestran todos los de esa categoría; en "Todos" vuelve a colapsar.
    document.querySelectorAll(".proj-filter").forEach((f) => {
      f.addEventListener("click", () => {
        const todos = f.dataset.cat === "todos";
        grid.classList.toggle("is-collapsed", todos);
        wrap.hidden = !todos;
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Ver los " + total + " proyectos";
      });
    });
  }

  const rw = document.querySelector("[data-rw-count]");
  if (rw) {
    const pintar = () => { const n = document.querySelectorAll(".reflect-weeks ol li").length; rw.textContent = n ? "· " + n + " semanas" : ""; };
    pintar();
    const ol = document.querySelector(".reflect-weeks ol");
    if (ol) new MutationObserver(pintar).observe(ol, { childList: true });
  }
})();
