import { initRutinas } from "./modules/rutinas.js";
import { initReloj } from "./modules/reloj.js";
import { initBitacora } from "./modules/bitacora.js";
import { initPuntaje } from "./modules/puntaje.js";
import { initBiblioteca } from "./modules/biblioteca.js";

const panels = document.querySelectorAll(".panel");
const tabs = document.querySelectorAll(".tab");

function setupTabs() {
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const tabId = tab.dataset.tab;

      tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
      panels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.id === tabId);
      });
    });
  });
}

async function loadMockData() {
  const response = await fetch("./data/mock.json");
  if (!response.ok) {
    throw new Error("No se pudo cargar data/mock.json");
  }
  return response.json();
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js");
    });
  }
}

async function boot() {
  setupTabs();
  registerServiceWorker();

  const data = await loadMockData();
  initRutinas(document.getElementById("rutinas"), data);
  initReloj(document.getElementById("reloj"));
  initBitacora(document.getElementById("bitacora"), data);
  initPuntaje(document.getElementById("puntaje"), data);
  initBiblioteca(document.getElementById("biblioteca"), data);
}

boot().catch((error) => {
  console.error(error);
  document.body.insertAdjacentHTML(
    "beforeend",
    `<p style="padding:1rem;color:#991b1b;">Error al iniciar la app: ${error.message}</p>`
  );
});
