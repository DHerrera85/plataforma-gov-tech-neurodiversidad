export function initBiblioteca(container, data) {
  const documentos = data.biblioteca || [];

  container.innerHTML = `
    <h2>Biblioteca Federal</h2>
    <p>Recursos de lectura fácil y contenidos curriculares.</p>
    <div class="grid">
      ${documentos
        .map(
          (doc) => `
            <article class="card">
              <h3>${doc.titulo}</h3>
              <p>${doc.nivel}</p>
              <a href="${doc.url}" target="_blank" rel="noopener">Ver recurso</a>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}
