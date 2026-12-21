const celebrateButton = document.querySelector("#celebrate");
const confettiContainer = document.querySelector("#confetti");
const birthdayMessage = document.querySelector("#birthday-message");
const confettiColors = ["#d86f78", "#e7ae4f", "#718fa4", "#8ba77b", "#9d75a4"];

celebrateButton.addEventListener("click", () => {
  birthdayMessage.textContent = "¡Que todos tus deseos se hagan realidad! 🎂";

  for (let index = 0; index < 65; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = confettiColors[index % confettiColors.length];
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    confettiContainer.append(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
});
