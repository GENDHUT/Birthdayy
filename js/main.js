
const screens = [...document.querySelectorAll(".screen")];
const envelope = document.getElementById("openEnvelope");
const openTextButton = document.getElementById("openTextButton");
const music = document.getElementById("birthdaySong");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const toast = document.getElementById("toast");

let currentScreen = "home";
let musicPlaying = false;
let secretClicks = 0;
let toastTimer;

const memoryNotes = {
  1: "I hope you know that even the smallest moments with you become the biggest treasures in my heart. ♡",
  2: "If I could revisit one ordinary day, I'd choose a day with you. Every single time.",
  3: "This is one of those memories that quietly makes me smile. Thank you for being in it."
};

// ==============================
// TOAST NOTIFICATION
// ==============================

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ==============================
// SCREEN NAVIGATION
// ==============================

function showScreen(id) {
  const target = document.getElementById(id);

  if (!target) return;

  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  target.classList.add("active");
  currentScreen = id;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (id === "birthday") {
    showToast("A whole new chapter, just for you. ♡");
  }
}

// ==============================
// OPEN ENVELOPE
// ==============================

function openExperience() {
  if (envelope.classList.contains("opened")) return;

  envelope.classList.add("opened");

  setTimeout(() => {
    showScreen("birthday");
  }, 650);
}

envelope.addEventListener("click", openExperience);
openTextButton.addEventListener("click", openExperience);

// ==============================
// NAVIGATION BUTTONS
// ==============================

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.go);
  });
});

// ==============================
// MEMORY GALLERY
// ==============================

document.querySelectorAll(".memory-card").forEach(card => {
  card.addEventListener("click", () => {
    const note = memoryNotes[card.dataset.memory];

    document.getElementById("modalMessage").textContent = note;
    document.getElementById("memoryModal").classList.add("show");
  });
});

function closeModal() {
  document.getElementById("memoryModal").classList.remove("show");
}

document.getElementById("modalClose").addEventListener("click", closeModal);

document.getElementById("memoryModal").addEventListener("click", event => {
  if (event.target.id === "memoryModal") {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// ==============================
// REASONS I LOVE YOU
// ==============================

document.querySelectorAll(".reason-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");

    if (
      document.querySelectorAll(".reason-card.flipped").length === 4
    ) {
      showToast(
        "You found all four little reasons. There are a million more. ♡"
      );
    }
  });
});

// ==============================
// LOVE LETTER
// ==============================

document.getElementById("revealLetter").addEventListener("click", () => {
  const body = document.getElementById("letterBody");

  body.classList.remove("typing");

  const paragraphs = [...body.querySelectorAll("p")];

  paragraphs.forEach(p => {
    p.classList.remove("visible");
  });

  body.classList.add("typing");

  paragraphs.forEach((p, index) => {
    setTimeout(() => {
      p.classList.add("visible");
    }, index * 850);
  });

  showToast("A letter, written from my heart. ♡");
});

// ==============================
// BIRTHDAY CAKE & CANDLE
// ==============================

document.getElementById("blowCandle").addEventListener("click", () => {
  const cake = document.querySelector(".cake-wrap");

  if (cake.classList.contains("blown")) return;

  cake.classList.add("blown");

  document.getElementById("wishMessage").textContent =
    "Your wish is on its way. ✨";

  document.getElementById("finalMessage").classList.remove("hidden");

  launchConfetti();

  showToast("Make every wish count, birthday girl! ♡");
});

// ==============================
// SECRET EASTER EGG + AUTO PLAY GERUA
// ==============================

document.getElementById("secretTrigger").addEventListener("click", async () => {
  secretClicks += 1;

  if (secretClicks >= 3) {
    // Tampilkan pesan rahasia
    document.getElementById("secretNote").classList.remove("hidden");

    // Putar Gerua otomatis
    try {
      await music.play();

      // Status tombol diperbarui melalui event "play"
      showToast("You found our little secret. Gerua is playing. ♡");

    } catch (error) {
      showToast(
        "Our little secret is here. Tap Our Song to play Gerua. ♡"
      );
    }

    secretClicks = 0;

  } else {
    showToast(`A little secret… (${3 - secretClicks} more)`);
  }
});

// ==============================
// MUSIC PLAYER - GERUA
// ==============================

// Tombol Our Song untuk Play / Pause
musicToggle.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
    } else {
      music.pause();
    }

  } catch (error) {
    showToast(
      "Tambahkan file gerua.mp3 ke folder assets/music terlebih dahulu."
    );
  }
});

// Ketika musik mulai diputar
music.addEventListener("play", () => {
  musicPlaying = true;

  musicLabel.textContent = "Pause song";

  musicToggle.setAttribute(
    "aria-label",
    "Jeda musik"
  );
});

// Ketika musik dijeda atau selesai
music.addEventListener("pause", () => {
  musicPlaying = false;

  musicLabel.textContent = "Our song";

  musicToggle.setAttribute(
    "aria-label",
    "Putar musik"
  );
});

// Jika lagu selesai diputar
music.addEventListener("ended", () => {
  musicPlaying = false;

  musicLabel.textContent = "Our song";

  musicToggle.setAttribute(
    "aria-label",
    "Putar musik"
  );
});

// ==============================
// RESTART EXPERIENCE
// ==============================

document.getElementById("restartButton").addEventListener("click", () => {
  // Reset envelope
  envelope.classList.remove("opened");

  // Reset reason cards
  document.querySelectorAll(".reason-card").forEach(card => {
    card.classList.remove("flipped");
  });

  // Reset birthday cake
  document.querySelector(".cake-wrap").classList.remove("blown");

  // Reset birthday message
  document.getElementById("finalMessage").classList.add("hidden");

  document.getElementById("secretNote").classList.add("hidden");

  document.getElementById("wishMessage").textContent =
    "Make a wish, birthday girl.";

  // Reset secret clicks
  secretClicks = 0;

  // Kembali ke halaman awal
  showScreen("home");
});

// ==============================
// CONFETTI ANIMATION
// ==============================

function launchConfetti() {
  const colors = [
    "#824b52",
    "#b89a76",
    "#e7cfc1",
    "#fff8ee"
  ];

  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("span");

    piece.style.cssText = `
      position:fixed;
      z-index:50;
      top:-15px;
      left:${Math.random() * 100}vw;
      width:${5 + Math.random() * 6}px;
      height:${8 + Math.random() * 8}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      opacity:.9;
      pointer-events:none;
      border-radius:2px;
      transform:rotate(${Math.random() * 360}deg);
      animation:confettiFall ${2.5 + Math.random() * 2.5}s linear forwards;
    `;

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 5200);
  }
}

// CSS animation for confetti
const confettiStyle = document.createElement("style");

confettiStyle.textContent = `
  @keyframes confettiFall {
    to {
      transform: translateY(110vh) rotate(900deg);
      opacity: 0;
    }
  }
`;

document.head.appendChild(confettiStyle);

// ==============================
// KEYBOARD EASTER EGG
// Type "love"
// ==============================

let typed = "";

document.addEventListener("keydown", event => {
  if (event.key.length === 1) {
    typed = (typed + event.key.toLowerCase()).slice(-4);
  }

  if (typed === "love") {
    showToast("Sending you the biggest virtual hug. ♡");
  }
});
