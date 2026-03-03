export function initBitacora(container, data) {
  const registros = [...(data.bitacora || [])];

  container.innerHTML = `
    <h2>Bitácora Inclusiva</h2>
    <p>Registro de evidencias de aplicación en aula.</p>
    <div class="card">
      <label for="nota">Nota breve</label>
      <textarea id="nota" rows="3" placeholder="Ej: Secuencia visual aplicada con resultados positivos"></textarea>
      <button class="action" id="add-note">Agregar nota</button>
    </div>
    <div class="grid" id="entries"></div>
  `;

  const entries = container.querySelector("#entries");
  const noteInput = container.querySelector("#nota");
  const addBtn = container.querySelector("#add-note");

  const render = () => {
    entries.innerHTML = registros
      .map(
        (r) => `
          <article class="card">
            <h3>${r.fecha}</h3>
            <p>${r.nota}</p>
          </article>
        `
      )
      .join("");
  };

  addBtn.addEventListener("click", () => {
    const note = noteInput.value.trim();
    if (!note) return;
    registros.unshift({
      fecha: new Date().toLocaleDateString("es-AR"),
      nota: note
    });
    noteInput.value = "";
    render();
  });

  render();
}
