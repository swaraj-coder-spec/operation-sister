
// ==========================================
// THE SISTER FILES
// Created by Swaraj for Jarita
// ==========================================

const screens = document.querySelectorAll(".screen");

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  const nextScreen = document.getElementById(id);

  if (nextScreen) {
    nextScreen.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// SCREEN NAVIGATION
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.next);
  });
});

// ==========================================
// YES / NO DRAMA
// ==========================================

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const denialText = document.getElementById("denialText");
const continueBtn = document.getElementById("continueAfterChoice");

let noCount = 0;

const denialMessages = [
  "Nice try. The system disagrees. 😂",
  "Are you seriously denying this?",
  "Jarita, even your mirror knows!",
  "NO button is losing confidence.",
  "JUST PRESS YES ALREADY! 😭",
  "The authorities have been informed.",
  "Okay, this is getting embarrassing."
];

noBtn.addEventListener("click", () => {
  noCount++;

  const yesScale = Math.min(1 + noCount * 0.22, 3.5);
  const noScale = Math.max(1 - noCount * 0.09, 0.3);

  yesBtn.style.transform = `scale(${yesScale})`;
  noBtn.style.transform = `scale(${noScale})`;

  denialText.textContent =
    denialMessages[Math.min(noCount - 1, denialMessages.length - 1)];

  if (noCount >= 5) {
    noBtn.textContent = "OKAY FINE 😭";
  }
});

yesBtn.addEventListener("click", () => {
  denialText.textContent =
    "CONFESSION ACCEPTED. Drama Queen status officially confirmed. 👑";

  yesBtn.disabled = true;
  noBtn.disabled = true;

  continueBtn.classList.remove("hidden");
});

// ==========================================
// INTERROGATION QUIZ
// ==========================================

const quizOptions = document.querySelectorAll(".quiz-option");
const quizResult = document.getElementById("quizResult");

let correctAnswers = 0;
let answeredQuestions = 0;

quizOptions.forEach(option => {
  option.addEventListener("click", () => {
    const question = option.closest(".question-card");

    if (question.dataset.answered) return;

    question.dataset.answered = "true";
    answeredQuestions++;

    if (option.dataset.answer === "right") {
      correctAnswers++;
      option.textContent += " ✓";
      option.style.borderColor = "#48eaff";
    } else {
      option.textContent += " ✗";
      option.style.borderColor = "#ff3cac";
    }

    if (answeredQuestions === 3) {
      quizResult.textContent =
        `Result: ${correctAnswers}/3. Investigation complete! 😂`;
    }
  });
});

// ==========================================
// ROAST GENERATOR
// ==========================================

const roasts = [
  "Your attitude has its own electricity bill. ⚡",
  "Even Google can't find your logic. 💀",
  "You are the reason the word DRAMA exists.",
  "Your brain has too many background apps running.",
  "NASA wants to study your level of overthinking.",
  "You don't enter a room. You create an event.",
  "Your mood changes faster than Wi-Fi signals.",
  "Breaking news: Jarita has started another argument.",
  "You are 50% attitude and 50% hunger.",
  "Even your excuses need excuses. 😭",
  "You are the reason the word DRAMA exists.",
  "kabhi hasne ka mann ho to mirror ke samne chali jaiyo hassi aa jayega joker hai na🤡🤡."
  
];

document.getElementById("roastBtn").addEventListener("click", () => {
  const random = Math.floor(Math.random() * roasts.length);

  document.getElementById("roastText").textContent = roasts[random];
});

// ==========================================
// CHARACTER SELECT
// ==========================================

const characterMessages = {
  "😡 Angry Jarita": "WARNING: Everyone stay 10 metres away!",
  "🥺 Cute Jarita": "A rare species. Handle with care. ❤️",
  "🍕 Hungry Jarita": "Emergency food delivery required!",
  "🎭 Drama Jarita": "The entire theatre belongs to her."
};

document.querySelectorAll(".character-option").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("characterResult").textContent =
      characterMessages[button.textContent];
  });
});

// ==========================================
// LUCK MACHINE
// ==========================================

const gameStart = document.getElementById("gameStart");
const gameScore = document.getElementById("gameScore");
const gameTimer = document.getElementById("gameTimer");

let score = 0;
let gameActive = false;
let gameInterval;

gameStart.addEventListener("click", () => {
  if (gameActive) {
    score++;
    gameScore.textContent = score;
    return;
  }

  score = 0;
  gameActive = true;

  gameScore.textContent = score;
  gameTimer.textContent = "8 seconds remaining!";
  gameStart.textContent = "TAP TO SCORE!";

  gameStart.onclick = null;

  const startTime = Date.now();

  gameStart.addEventListener("click", gameTap);

  function gameTap() {
    if (!gameActive) return;

    score++;
    gameScore.textContent = score;
  }

  gameInterval = setInterval(() => {
    const remaining = 8 - Math.floor((Date.now() - startTime) / 1000);

    if (remaining > 0) {
      gameTimer.textContent = `${remaining} seconds remaining!`;
    } else {
      clearInterval(gameInterval);
      gameActive = false;
      gameTimer.textContent = `TIME UP! Your score: ${score} 🎉`;
      gameStart.textContent = "PLAY AGAIN";
      gameStart.removeEventListener("click", gameTap);
      gameStart.onclick = null;
    }
  }, 200);
});

// ==========================================
// LUCK MACHINE
// ==========================================

const fortunes = [
  "You will become even more dramatic.",
  "A surprise is waiting for you. 🎁",
  "Your food cravings will never end.",
  "Someone secretly thinks you are awesome. ❤️",
  "Your next year will bring new adventures.",
  "You are officially lucky today!",
  "Warning: Swaraj will annoy you forever."

];

document.getElementById("luckBtn").addEventListener("click", () => {
  const random = Math.floor(Math.random() * fortunes.length);

  document.getElementById("luckText").textContent = fortunes[random];
});

// ==========================================
// SECRET VAULT
// ==========================================

const unlockVault = document.getElementById("unlockVault");
const vaultCode = document.getElementById("vaultCode");
const vaultMessage = document.getElementById("vaultMessage");
const vaultContinue = document.getElementById("vaultContinue");

unlockVault.addEventListener("click", () => {
  if (vaultCode.value.trim() === "10") {
    vaultMessage.textContent = "ACCESS GRANTED. WELCOME, JARITA! 🔓";
    vaultMessage.style.color = "#48eaff";
    vaultContinue.classList.remove("hidden");
  } else {
    vaultMessage.textContent = "ACCESS DENIED. TRY AGAIN! 😂";
    vaultMessage.style.color = "#ff3cac";
  }
});

// ==========================================
// MYSTERY GIFT
// ==========================================

const openGift = document.getElementById("openGift");
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

openGift.addEventListener("click", () => {
  giftBox.textContent = "💝";
  giftMessage.textContent =
    "SURPRISE! Your biggest gift is having a sibling like Swaraj. 😂❤️";

  openGift.disabled = true;
  openGift.textContent = "GIFT OPENED ✓";
});

// ==========================================
// OPEN WHEN LETTERS
// ==========================================

const letters = {
  happy: "Keep smiling, you deserve all the happiness in the world. ❤️",
  sad: "Bad days don't last forever. You are stronger than you think. Sending you sibling-level support. ❤️",
  angry: "Take a deep breath. And please don't blame Swaraj for everything. 😂",
};

document.querySelectorAll(".letter-option").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("letterMessage").textContent =
      letters[button.dataset.letter];
  });
});

// ==========================================
// BIRTHDAY CELEBRATION
// ==========================================

function celebrate() {
      const wishMessage = document.getElementById("wishMessage");
  wishMessage.classList.remove("hidden");
  document.getElementById("celebrateBtn").textContent = "WISH GRANTED ✨";
  document.getElementById("celebrateBtn").disabled = true;

  const emojis = ["🎉", "🎂", "💖", "✨", "🎊", "🌸"];

  for (let i = 0; i < 65; i++) {
    const particle = document.createElement("span");

    particle.textContent =
      emojis[Math.floor(Math.random() * emojis.length)];

    particle.style.position = "fixed";
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = "-40px";
    particle.style.fontSize = 20 + Math.random() * 20 + "px";
    particle.style.zIndex = "9999";
    particle.style.pointerEvents = "none";

    document.body.appendChild(particle);

    const duration = 2000 + Math.random() * 2000;

    particle.animate([
      {
        transform: "translateY(0) rotate(0deg)",
        opacity: 1
      },
      {
        transform: `translateY(${window.innerHeight + 100}px) rotate(500deg)`,
        opacity: 0
      }
    ], {
      duration: duration,
      easing: "ease-in"
    });

    setTimeout(() => particle.remove(), duration);
  }
}


const celebrateBtn = document.getElementById("celebrateBtn");

if (celebrateBtn) {
  celebrateBtn.addEventListener("click", celebrate);
}

// ==========================================
// RESTART
// ==========================================

const restartBtn = document.getElementById("restartBtn");

if (restartBtn) {
  restartBtn.addEventListener("click", () => {
    location.reload();
  });
}

console.log("THE SISTER FILES: SYSTEM ONLINE.");
console.log("SUBJECT: JARITA CHAKRABORTY");
console.log("CREATOR: SWARAJ");

// ==========================================
// FULL SCREEN PHOTO VIEWER
// ==========================================

const photoViewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const closeViewer = document.getElementById("closeViewer");

const galleryPhotos = document.querySelectorAll(".photo-grid img");

// Open photo
galleryPhotos.forEach((photo) => {
    photo.addEventListener("click", () => {
        console.log("PHOTO CLICKED!");
        console.log("Viewer:", photoViewer);

        viewerImage.src = photo.src;
        photoViewer.classList.add("active");

        console.log("Classes:", photoViewer.className);
    });
});

// Close using X button
closeViewer.addEventListener("click", () => {
    photoViewer.classList.remove("active");
});

// Close by clicking background
photoViewer.addEventListener("click", (event) => {
    if (event.target === photoViewer) {
        photoViewer.classList.remove("active");
    }
});

// Close using Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        photoViewer.classList.remove("active");
    }
});

// ==========================================
// FILE 013 - FINAL VERDICT
// ==========================================

const verdictBtn = document.getElementById("verdictBtn");
const verdictText = document.getElementById("verdictText");

verdictBtn.addEventListener("click", () => {

  verdictText.classList.remove("hidden");

  verdictText.innerHTML = `
    ⚖️ FINAL VERDICT ⚖️
    <br><br>
    GUILTY OF BEING THE MOST ANNOYING SISTER!
    <br><br>
    SENTENCE: LIFETIME MEMBERSHIP
    OF SWARAJ'S FAMILY. 😂❤️
    <br><br>
    NO APPEAL. NO REFUND.
  `;

  verdictBtn.textContent = "CASE CLOSED 🔒";
  verdictBtn.disabled = true;
});


// ==========================================
// FINAL SECRET REVEAL
// ==========================================

const secretBtn = document.getElementById("secretBtn");
const secretMessage = document.getElementById("secretMessage");

if (secretBtn && secretMessage) {
  secretBtn.addEventListener("click", () => {
    secretMessage.classList.remove("hidden");

    secretBtn.textContent = "SECRET EXPOSED 💀";
    secretBtn.disabled = true;

    console.log("WARNING: JARITA'S SECRET FILE EXPOSED.");
  });
}

console.log("FINAL SCREEN: READY.");

