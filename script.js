const giftButton = document.getElementById("giftButton");
const confettiContainer = document.getElementById("confettiContainer");
const flash = document.getElementById("flash");
const successScreen = document.getElementById("successScreen");

let opened = false;

function createConfetti(count = 85) {
  const shapes = ["◆", "●", "■", "✦"];
  const colors = [
    "#ff7fa8",
    "#ffb3c7",
    "#ffd98e",
    "#a9d8ff",
    "#c8b6ff",
    "#ffffff"
  ];

  confettiContainer.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";

    const size = Math.random() * 8 + 6;
    const left = Math.random() * 100;
    const drift = (Math.random() - 0.5) * 220;
    const duration = Math.random() * 2.2 + 2.1;
    const delay = Math.random() * 0.45;
    const rotation = `${Math.random() * 900 - 450}deg`;

    piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    piece.style.left = `${left}%`;
    piece.style.fontSize = `${size}px`;
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--drift", `${drift}px`);
    piece.style.setProperty("--duration", `${duration}s`);
    piece.style.setProperty("--rotation", rotation);
    piece.style.animationDelay = `${delay}s`;

    confettiContainer.appendChild(piece);
  }
}

giftButton.addEventListener("click", () => {
  if (opened) return;
  opened = true;

  giftButton.classList.add("opening");
  createConfetti();

  setTimeout(() => {
    flash.classList.add("active");
  }, 280);

  setTimeout(() => {
    /* PHASE 2 CONNECTION: Phase 1 appearance before this point is untouched. */
    successScreen.classList.remove("show");
    successScreen.setAttribute("aria-hidden", "true");

    const phase2 = document.getElementById("birthdayGreetingPhase2");
    phase2.classList.add("show");
    phase2.setAttribute("aria-hidden", "false");
  }, 850);
});

// =========================================================
// PHASE 2 — Birthday Greeting
// =========================================================
const birthdayName = "Sanda";
const phase2Name = document.getElementById("birthdayName");
const phase2Music = document.getElementById("phase2Music");
const phase2Next = document.getElementById("phase2Next");

phase2Name.textContent = `🎂 ${birthdayName} ❤️`;

let phase2MusicOn = false;
phase2Music.addEventListener("click", () => {
  phase2MusicOn = !phase2MusicOn;
  phase2Music.classList.toggle("on", phase2MusicOn);
  phase2Music.textContent = phase2MusicOn ? "🔊 Music On" : "🎵 Music Off";
  phase2Music.setAttribute("aria-pressed", String(phase2MusicOn));
});

// =========================================================
// PHASE 3 — Simple Gift Catch Game
// =========================================================
const phase3Game = document.getElementById("phase3Game");
const phase3Field = document.getElementById("phase3Field");
const phase3ScoreEl = document.getElementById("phase3Score");
const phase3Win = document.getElementById("phase3Win");
const phase3Next = document.getElementById("phase3Next");

let phase3Score = 0;
let phase3Running = false;
let phase3SpawnTimer = null;

const phase3Objects = ["🍎", "🧸", "⭐", "🍭", "🎈", "🎁"];

function showPhase3() {
  document.getElementById("birthdayGreetingPhase2").classList.remove("show");
  document.getElementById("birthdayGreetingPhase2").setAttribute("aria-hidden", "true");
  phase3Game.classList.add("show");
  phase3Game.setAttribute("aria-hidden", "false");
  startPhase3();
}

function startPhase3() {
  phase3Score = 0;
  phase3ScoreEl.textContent = "0";
  phase3Win.classList.remove("show");
  phase3Win.setAttribute("aria-hidden", "true");
  phase3Field.innerHTML = "";
  phase3Running = true;
  clearInterval(phase3SpawnTimer);
  for (let i = 0; i < 4; i++) setTimeout(spawnPhase3Object, i * 320);
  phase3SpawnTimer = setInterval(spawnPhase3Object, 720);
}

function spawnPhase3Object() {
  if (!phase3Running) return;
  const item = document.createElement("button");
  const value = phase3Objects[Math.floor(Math.random() * phase3Objects.length)];
  const isGift = value === "🎁";
  item.type = "button";
  item.className = `phase3-object${isGift ? " gift" : ""}`;
  item.textContent = value;
  item.setAttribute("aria-label", isGift ? "Gift" : "Object");
  item.style.left = `${8 + Math.random() * 84}%`;
  item.style.setProperty("--fly-duration", `${2.5 + Math.random() * 1.4}s`);
  item.style.setProperty("--fly-drift", `${(Math.random() - 0.5) * 90}px`);
  item.addEventListener("pointerdown", () => {
    if (!phase3Running) return;
    if (isGift) {
      phase3Score += 1;
      phase3ScoreEl.textContent = String(phase3Score);
      item.classList.add("caught");
      setTimeout(() => item.remove(), 180);
      if (phase3Score >= 5) finishPhase3();
    } else {
      item.classList.add("wrong");
      setTimeout(() => item.classList.remove("wrong"), 180);
    }
  }, { once: false });
  phase3Field.appendChild(item);
  setTimeout(() => item.remove(), 4500);
}

function finishPhase3() {
  phase3Running = false;
  clearInterval(phase3SpawnTimer);
  phase3Win.classList.add("show");
  phase3Win.setAttribute("aria-hidden", "false");
}

phase2Next.addEventListener("click", showPhase3);

// =========================================================
// PHASE 4 — Make a Birthday Wish
// =========================================================
const phase4Wish = document.getElementById("phase4Wish");
const phase4WishButton = document.getElementById("phase4WishButton");
const phase4Result = document.getElementById("phase4Result");
const phase4Flame = document.getElementById("phase4Flame");
const phase4TapHint = document.getElementById("phase4TapHint");
const phase4Next = document.getElementById("phase4Next");

phase3Next.addEventListener("click", () => {
  phase3Game.classList.remove("show");
  phase3Game.setAttribute("aria-hidden", "true");
  phase4Wish.classList.add("show");
  phase4Wish.setAttribute("aria-hidden", "false");
});

phase4WishButton.addEventListener("click", () => {
  phase4WishButton.disabled = true;
  phase4WishButton.querySelector("span").textContent = "WISHING...";
  phase4TapHint.textContent = "ขอพรเสร็จแล้ว... ✨";
  phase4Flame.classList.add("blown");
  phase4Wish.classList.add("wish-complete");

  setTimeout(() => {
    phase4Result.classList.add("show");
    phase4Result.setAttribute("aria-hidden", "false");
  }, 650);
});

// =========================================================
// PHASE 5 — Birthday Surprise Gift
// =========================================================
const phase5Surprise = document.getElementById("phase5Surprise");
const phase5Gift = document.getElementById("phase5Gift");
const phase5GiftScene = document.getElementById("phase5GiftScene");
const phase5Open = document.getElementById("phase5Open");
const phase5Hint = document.getElementById("phase5Hint");
const phase5Reveal = document.getElementById("phase5Reveal");
const phase5PaperBurst = document.getElementById("phase5PaperBurst");

phase4Next.addEventListener("click", () => {
  // Close Phase 4 completely before Phase 5 appears.
  phase4Wish.classList.remove("show");
  phase4Wish.classList.add("phase4-hidden");
  phase4Wish.setAttribute("aria-hidden", "true");

  phase5Surprise.classList.add("show");
  phase5Surprise.setAttribute("aria-hidden", "false");
});

function createPhase5PaperBurst() {
  const shapes = ["▰", "◆", "●", "✦", "♥", "▪"];
  const colors = ["#ff7fa8", "#ffd36e", "#a9dcff", "#c9b5ff", "#ffffff", "#ffabc4"];
  phase5PaperBurst.innerHTML = "";

  for (let i = 0; i < 34; i++) {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * i / 34) + (Math.random() - .5) * .28;
    const distance = 105 + Math.random() * 170;
    piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    piece.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--y", `${Math.sin(angle) * distance - 45}px`);
    piece.style.setProperty("--r", `${Math.random() * 900 - 450}deg`);
    piece.style.setProperty("--delay", `${Math.random() * .12}s`);
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.fontSize = `${10 + Math.random() * 13}px`;
    piece.style.animationDuration = `${.9 + Math.random() * .65}s`;
    phase5PaperBurst.appendChild(piece);
  }
}

function openPhase5Gift() {
  if (phase5Open.disabled) return;
  phase5Open.disabled = true;
  phase5Open.innerHTML = "OPENING... <span>✨</span>";
  phase5Hint.textContent = "ว้าว! ของขวัญกำลังเปิดแล้ว... 💖";
  phase5Gift.classList.add("opened");
  phase5GiftScene.classList.add("bursting");
  createPhase5PaperBurst();

  setTimeout(() => {
    phase5Open.style.display = "none";
    phase5Hint.style.display = "none";
    document.querySelector(".phase5-open-note").style.display = "none";
    phase5Reveal.classList.add("show");
    phase5Reveal.setAttribute("aria-hidden", "false");
  }, 1050);
}

phase5Open.addEventListener("click", openPhase5Gift);
phase5Gift.addEventListener("click", openPhase5Gift);

document.getElementById("phase5Next").addEventListener("click", () => {
  alert("Phase 6 is ready to be built next 🎀");
});
