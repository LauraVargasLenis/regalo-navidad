// ==============================================
// REGALO DE NAVIDAD · JavaScript sencillo
// Temas de Riwi: DOM, eventos, clases y funciones.
// ==============================================

const openGiftButton = document.querySelector("#openGift");
const giftInstruction = document.querySelector("#giftInstruction");
const giftArea = document.querySelector("#giftArea");
const reveal = document.querySelector("#reveal");
const revealTitle = document.querySelector("#revealTitle");
const confetti = document.querySelector("#confetti");

let alreadyOpened = false;

// Crea papelitos de colores que salen desde el regalo.
function throwConfetti() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const colors = ["#e6bc76", "#f8e2b7", "#e9a5a7", "#f7f1e8", "#c77d8c"];

  for (let i = 0; i < 44; i++) {
    const piece = document.createElement("span");
    piece.classList.add("confetti__piece");

    piece.style.left = `${42 + Math.random() * 16}%`;
    piece.style.setProperty("--piece-color", colors[i % colors.length]);
    piece.style.setProperty("--end-x", `${(Math.random() - 0.5) * 540}px`);
    piece.style.setProperty("--end-y", `${(Math.random() - 0.25) * 390}px`);
    piece.style.setProperty("--rotation", `${Math.random() * 900 - 450}deg`);
    piece.style.setProperty("--duration", `${1.4 + Math.random() * 1.5}s`);

    confetti.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

// Cuando toca el regalo, la caja desaparece y aparece la tarjeta original.
function openGift() {
  // Evita abrir la caja más de una vez.
  if (alreadyOpened) return;
  alreadyOpened = true;

  openGiftButton.classList.add("is-open");
  openGiftButton.setAttribute("aria-expanded", "true");
  openGiftButton.disabled = true;
  giftInstruction.textContent = "Preparé esto pensando en nosotros ♡";
  throwConfetti();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animationTime = reduceMotion ? 0 : 700;

  window.setTimeout(() => {
    giftArea.classList.add("is-revealed");
    reveal.hidden = false;
    window.requestAnimationFrame(() => reveal.classList.add("is-visible"));

    // Desplazamiento suave para que la sorpresa se vea completa en celular.
    window.setTimeout(() => {
      revealTitle.focus({ preventScroll: true });
      reveal.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
    }, reduceMotion ? 0 : 180);
  }, animationTime);
}

openGiftButton.addEventListener("click", openGift);
