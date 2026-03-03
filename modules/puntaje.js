export function initPuntaje(container, data) {
  const evidencias = data.metricas?.secuenciasAplicadas || 0;
  const certificados = Math.floor(evidencias / 5);
  const puntos = Number((certificados * 0.05).toFixed(2));

  container.innerHTML = `
    <h2>Sistema de Incentivos</h2>
    <p>Demo de cálculo de certificación por práctica inclusiva.</p>
    <div class="card">
      <p>Secuencias registradas: <strong>${evidencias}</strong></p>
      <p>Certificados generados: <strong>${certificados}</strong></p>
      <p>Puntaje estimado: <span class="badge">${puntos} puntos</span></p>
      <small>Regla demo: 1 certificado cada 5 secuencias.</small>
    </div>
  `;
}
