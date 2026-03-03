export function initRutinas(container, data) {
  const secuencias = data.rutinas || [];

  container.innerHTML = `
    <h2>Generador de Rutinas</h2>
    <p>Plantillas de anticipadores visuales (mañana/tarde).</p>
    <div class="grid">
      ${secuencias
        .map(
          (item) => `
            <article class="card">
              <h3>${item.nombre}</h3>
              <p>${item.turno}</p>
              <ul>
                ${item.pasos.map((paso) => `<li>${paso}</li>`).join("")}
              </ul>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}
