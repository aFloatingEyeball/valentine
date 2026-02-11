const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const msg = document.getElementById("msg");
const hearts = document.getElementById("hearts");
const bg = document.getElementById("bg");

let noCount = 0;
const noLines = [
  "wait are you sure? 🥺",
  "c’monnnn ;)",
  "Did you misclick💗",
  "I’m gonna cry ;(",
  "Gotta be quicker than that😹",
  "my heart just skipped a beat 💔",
  "seventh time’s the charm? ✨",
  "I brought snacks… 🍿",
  "and maybe a movie too? 🎬❤️",
  "ok last chance… please? 🙏💘"
];

function popHearts(amount = 18) {
  const heartChars = ["💖","💘","💝","💕","💗","❤️"];
  for (let i = 0; i < amount; i++) {
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
    h.style.left = Math.random() * 100 + "vw";
    h.style.top = (60 + Math.random() * 30) + "vh";
    h.style.animationDelay = (Math.random() * 0.25) + "s";
    h.style.fontSize = (14 + Math.random() * 22) + "px";
    hearts.appendChild(h);
    h.addEventListener("animationend", () => h.remove());
  }
}

// Background spawner: hearts + bunnies
function spawnBgThing() {
  if (!bg) return;

  const makeBunny = Math.random() < 0.22; // ~22% bunnies, rest hearts
  const el = document.createElement("div");

  if (makeBunny) {
    el.className = "bg-bunny";
    el.textContent = Math.random() < 0.5 ? "🐰" : "🐇";
    el.style.fontSize = (18 + Math.random() * 32) + "px";
    el.style.animationDuration = (12 + Math.random() * 10) + "s";
  } else {
    el.className = "bg-heart";
    el.textContent = "❤️";
    el.style.fontSize = (10 + Math.random() * 22) + "px";
    el.style.animationDuration = (8 + Math.random() * 10) + "s";
  }

  el.style.left = Math.random() * 100 + "vw";
  el.style.animationDelay = (Math.random() * 0.35) + "s";

  bg.appendChild(el);

  // Clean up after animation finishes (extra buffer)
  const cleanupMs = 22000;
  setTimeout(() => el.remove(), cleanupMs);
}

// Kick off background animation
// (delay a tiny bit so DOM is ready even if scripts move)
setTimeout(() => {
  // Start with a few instantly so you SEE it immediately
  for (let i = 0; i < 18; i++) spawnBgThing();

  // Then keep spawning
  setInterval(spawnBgThing, 550);
}, 80);

// YES button
yesBtn.addEventListener("click", () => {
  msg.textContent = "YAYYY 🦝❤️🐰 I love you. It’s a date 😚";
  popHearts(45);
  yesBtn.disabled = true;
  noBtn.disabled = true;
});

// NO button: dodge on hover
noBtn.addEventListener("mouseenter", () => {
  const cardRect = document.querySelector(".card").getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = cardRect.width - btnRect.width - 20;
  const maxY = cardRect.height - btnRect.height - 20;

  const x = Math.random() * Math.max(40, maxX);
  const y = Math.random() * Math.max(40, maxY);

  noBtn.style.position = "absolute";
  noBtn.style.left = (cardRect.left + x) + "px";
  noBtn.style.top = (cardRect.top + y) + "px";

  msg.textContent = noLines[Math.min(noCount, noLines.length - 1)];
  noCount++;
});

noBtn.addEventListener("click", () => {
  msg.textContent = "hey! no cheating 😭";
});