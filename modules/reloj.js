export function initReloj(container) {
  let remaining = 600;
  let intervalId = null;

  container.innerHTML = `
    <h2>Reloj de Arena Digital</h2>
    <p>Temporizador visual para transiciones de clase.</p>
    <div class="card">
      <label for="minutes">Minutos</label>
      <input id="minutes" type="number" min="1" max="60" value="10" />
      <p class="timer" id="timer-view">10:00</p>
      <button class="action" id="start-timer">Iniciar / Reiniciar</button>
      <button class="action" id="pause-timer">Pausar</button>
    </div>
  `;

  const minutesInput = container.querySelector("#minutes");
  const timerView = container.querySelector("#timer-view");
  const startBtn = container.querySelector("#start-timer");
  const pauseBtn = container.querySelector("#pause-timer");

  const render = () => {
    const min = String(Math.floor(remaining / 60)).padStart(2, "0");
    const sec = String(remaining % 60).padStart(2, "0");
    timerView.textContent = `${min}:${sec}`;
  };

  const stop = () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  startBtn.addEventListener("click", () => {
    const minutes = Number(minutesInput.value);
    remaining = Math.max(1, minutes) * 60;
    render();
    stop();

    intervalId = setInterval(() => {
      remaining -= 1;
      render();
      if (remaining <= 0) stop();
    }, 1000);
  });

  pauseBtn.addEventListener("click", stop);
}
