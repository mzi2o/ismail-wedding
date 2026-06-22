const openBtn = document.getElementById("openBtn");
const cover = document.getElementById("cover");
const envelope = document.getElementById("envelope");
const invitation = document.getElementById("invitation");
const musicBtn = document.getElementById("musicBtn");
const weddingMusic = document.getElementById("weddingMusic");
const teaSound = document.getElementById("teaSound");

let musicStarted = false;

function createParticles(containerSelector, count) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.style.left = Math.random() * 100 + "%";
    s.style.animationDuration = 4 + Math.random() * 6 + "s";
    s.style.animationDelay = Math.random() * 5 + "s";
    s.style.opacity = 0.25 + Math.random() * 0.7;
    container.appendChild(s);
  }
}

createParticles(".gold-rain", 55);

function playWeddingMusic() {
  if (!weddingMusic) return;

  weddingMusic.volume = 0.85;
  weddingMusic.currentTime = 0;

  weddingMusic.play()
    .then(() => {
      musicStarted = true;
      musicBtn.classList.add("playing");
      musicBtn.style.display = "flex";
      console.log("Music started");
    })
    .catch((error) => {
      console.log("Music error:", error);
      musicBtn.style.display = "flex";
    });
}

openBtn.addEventListener("click", () => {
  envelope.classList.add("open");
  playWeddingMusic();

  setTimeout(() => {
    cover.style.display = "none";
    invitation.classList.remove("hidden");
    invitation.classList.add("fade-in");
    musicBtn.style.display = "flex";
  }, 3000);
});

musicBtn.addEventListener("click", () => {
  if (!weddingMusic) return;

  if (weddingMusic.paused) {
    weddingMusic.play();
    musicBtn.classList.add("playing");
  } else {
    weddingMusic.pause();
    musicBtn.classList.remove("playing");
  }
});

const weddingDate = new Date("2026-09-04T18:00:00").getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = weddingDate - now;

  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.22 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Merci, votre confirmation a été envoyée.");
});

if (weddingMusic) {
  weddingMusic.addEventListener("canplaythrough", () => {
    console.log("Music is ready");
  });

  weddingMusic.addEventListener("error", () => {
    console.log("Audio file not found or not supported");
  });
}
/* ===== SIMPLE TEA IMAGE CHANGE ===== */

const pourTeaBtn = document.getElementById("pourTeaBtn");
const atayImage = document.getElementById("atayImage");
const atayScene = document.querySelector(".atay-scene");
const teaMessage = document.getElementById("teaMessage");
const teaContinueBtn = document.getElementById("teaContinueBtn");
const trayGlow = document.getElementById("trayGlow");

if (pourTeaBtn && atayImage && atayScene) {
  pourTeaBtn.addEventListener("click", () => {

  if (teaSound) {
    teaSound.currentTime = 0;
    teaSound.play();
  }

  pourTeaBtn.disabled = true;
  pourTeaBtn.innerText = "Le thé est servi";

  atayImage.classList.add("changing");

  setTimeout(() => {
    atayImage.src = "./2.png";
    atayImage.classList.remove("changing");
    atayScene.classList.add("hot");
  }, 500);

});
}

if (teaContinueBtn) {
  teaContinueBtn.addEventListener("click", () => {
    const nextSection = document.querySelector(".section.zellige");
    if (nextSection) {
      nextSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
}