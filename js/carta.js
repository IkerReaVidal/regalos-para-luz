const envelope = document.querySelector(".envelope");
const openButton = document.querySelector("#open-letter");
const letter = document.querySelector("#letter");

openButton.addEventListener("click", () => {
  const isOpen = envelope.classList.toggle("is-open");
  openButton.setAttribute("aria-expanded", String(isOpen));
  openButton.textContent = isOpen ? "Cerrar la carta" : "Abrir la carta";
  envelope.setAttribute("aria-label", isOpen ? "Carta abierta" : "Carta cerrada");
  letter.setAttribute("aria-hidden", String(!isOpen));
});
