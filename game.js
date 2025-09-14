const board = document.getElementById("game-board");
const dropZone = document.getElementById("drop-zone");
const statusText = document.getElementById("status");
const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const levelText = document.getElementById("level");
const nextBtn = document.getElementById("nextBtn");

// Bunyi
const soundCorrect = document.getElementById("sound-correct");
const soundWrong = document.getElementById("sound-wrong");
const bgMusic = document.getElementById("bg-music");

// Semua nama
const allNames = ["Zara","Ali","Farah","Budi","Dina","Cempaka","Hafiz","Laila",
"Siti","Rafiq","Amir","Nadia","Yusuf","Khalid","Maya","Imran","Putri","Hana"];

// Level
let level = 1;
let levels = { 1: 5, 2: 8, 3: 12 };

let names = [];
let sorted = [];
let currentIndex = 0;
let score = 0;
let timeLeft = 60;
let timer;
let gameOver = false;

function startLevel(lvl) {
  board.innerHTML = "";
  dropZone.innerHTML = "";
  statusText.innerText = "";
  nextBtn.style.display = "none";

  level = lvl;
  currentIndex = 0;
  timeLeft = 60;
  gameOver = false;
  levelText.innerText = "Level: " + level;

  // Ambil nama rawak
  names = shuffle(allNames).slice(0, levels[level]);
  sorted = [...names].sort();

  names.forEach(name => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerText = name;
    card.draggable = true;

    card.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text", name);
    });

    board.appendChild(card);
  });

  // Reset & mula timer
  clearInterval(timer);
  timer = setInterval(() => {
    if (!gameOver) {
      timeLeft--;
      timerText.innerText = "Masa: " + timeLeft + "s";
      if (timeLeft <= 0) {
        statusText.innerText = "⏱️ Masa tamat! Markah akhir: " + score;
        endGame();
      }
    }
  }, 1000);

  // Main muzik latar bila mula
  bgMusic.volume = 0.4;
  bgMusic.play();
}

dropZone.addEventListener("dragover", (e) => e.preventDefault());

dropZone.addEventListener("drop", (e) => {
  if (gameOver) return;
  e.preventDefault();
  const name = e.dataTransfer.getData("text");

  if (name === sorted[currentIndex]) {
    const newCard = document.createElement("div");
    newCard.classList.add("card", "correct");
    newCard.innerText = name;
    dropZone.appendChild(newCard);

    currentIndex++;
    score += 10;
    scoreText.innerText = "Markah: " + score;

    soundCorrect.currentTime = 0;
    soundCorrect.play();

    if (currentIndex === sorted.length) {
      statusText.innerText = "🎉 Tahniah! Level " + level + " selesai.";
      endGame();

      if (level < Object.keys(levels).length) {
        nextBtn.style.display = "inline-block";
      } else {
        statusText.innerText += " 🏆 Anda sudah tamat semua level!";
        bgMusic.pause();
      }
    }
  } else {
    statusText.innerText = "❌ Salah! Nama seterusnya ialah: " + sorted[currentIndex];
    score -= 5;
    if (score < 0) score = 0;
    scoreText.innerText = "Markah: " + score;

    soundWrong.currentTime = 0;
    soundWrong.play();
  }
});

function endGame() {
  gameOver = true;
  clearInterval(timer);
}

nextBtn.addEventListener("click", () => {
  startLevel(level + 1);
});

// Fungsi shuffle
function shuffle(array) {
  let arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Start
startLevel(1);
