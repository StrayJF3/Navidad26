// --- Tarjeta: abrir / cerrar ---
const card = document.getElementById("card");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const jingle = document.getElementById("jingle");

openBtn.addEventListener("click", () => {
  card.classList.add("open");
  try {
    jingle.currentTime = 0;
    jingle.volume = 0.5;
    jingle.play();
  } catch (e) {
    /* algunos navegadores bloquean el audio hasta el primer gesto */
  }
});

closeBtn.addEventListener("click", () => {
  card.classList.remove("open");
  jingle.pause();
});

// --- Nieve ---
const snow = document.getElementById("snow");
const flakes = ["❄", "❅", "❆", "•"];

function crearCopos(cantidad) {
  for (let i = 0; i < cantidad; i++) {
    const f = document.createElement("span");
    f.className = "flake";
    f.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    f.style.left = Math.random() * 100 + "vw";
    f.style.fontSize = 8 + Math.random() * 18 + "px";
    const dur = 6 + Math.random() * 8; // 6s a 14s
    f.style.animationDuration = dur + "s";
    f.style.animationDelay = -Math.random() * dur + "s";
    f.style.opacity = 0.4 + Math.random() * 0.6;
    snow.appendChild(f);
  }
}

crearCopos(60);
