const snowContainer = document.querySelector("#snow");
const gift = document.querySelector("#gift");
const giftArea = document.querySelector(".gift-area");
const giftSurprise = document.querySelector("#gift-surprise");
const giftMessage = document.querySelector("#gift-message");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion) {
  for (let index = 0; index < 32; index += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = String(0.35 + Math.random() * 0.6);
    flake.style.fontSize = `${8 + Math.random() * 12}px`;
    flake.style.animationDuration = `${7 + Math.random() * 12}s`;
    flake.style.animationDelay = `${Math.random() * -18}s`;
    snowContainer.append(flake);
  }
}

gift.addEventListener("click", () => {
  const isOpen = gift.classList.toggle("is-open");
  gift.setAttribute("aria-expanded", String(isOpen));
  giftArea.classList.toggle("is-open", isOpen);
  giftSurprise.setAttribute("aria-hidden", String(!isOpen));
  giftMessage.textContent = isOpen
    ? "Ojala y nos veamos pronto para darte este abrazo"
    : "";
});
