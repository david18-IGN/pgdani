const questionEl = document.getElementById("question");
const stickerEl = document.getElementById("sticker");
const finalEl = document.getElementById("final");
const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", showStep);

const slides = [
  { text: "¡Hola, bombon! 🌸", img: "imgs/1.png" },
  { text: "No sé si fue coincidencia… 😁", img: "imgs/2.png" },
  { text: "O si el destino estaba aburrido ese día 🧸", img: "imgs/3.png" },
  { text: "Pero de alguna forma terminamos conociéndonos✨", img: "imgs/4.png" },
  { text: "Y tengo que admitir algo… ❤️ ", img: "imgs/5.png" },
  { text: "Fue una de las coincidencias más bonitas que tuve 💫 ", img: "imgs/5.png" },
];

let currentStep = 0;

function showStep() {
  if (currentStep < slides.length) {
    const slide = slides[currentStep];
    questionEl.textContent = slide.text;
    stickerEl.src = slide.img;
    stickerEl.classList.remove("hidden");
    currentStep++;
  } else {
    questionEl.classList.add("hidden");
    stickerEl.classList.add("hidden");
    finalEl.classList.remove("hidden");
    nextBtn.style.display = "none";
  }
}


showStep();

function createHearts(amount) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 5 + Math.random() * 5 + "s";
    heart.style.animationDelay = Math.random() * 5 + "s";
    fragment.appendChild(heart);
  }
  document.body.appendChild(fragment)
}

createHearts(40)