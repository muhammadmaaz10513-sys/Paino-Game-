// script.js

const keys = document.querySelectorAll(".key");
const scoreText = document.getElementById("score");

let score = 0;

// Real Piano Sounds
const sounds = {
  A: new Audio("audios/music-3.mp3"),
  W: new Audio("audios/music-4.mp3"),
  S: new Audio("audios/music-5.mp3"),
  E: new Audio("audios/music-6.mp3"),
  D: new Audio("audios/music-7.mp3"),
  F: new Audio("audios/music-8.mp3"),
  T: new Audio("audios/music-9.mp3"),
  G: new Audio("audios/music-10.mp3"),
  Y: new Audio("audios/music-6.mp3"),
  H: new Audio("audios/music-3.mp3"),
  U: new Audio("audios/music-7.mp3"),
  J: new Audio("audios/music-5.mp3"),
};

function playKey(letter) {

  const key = [...keys].find(k => k.dataset.key === letter);

  if (!key) return;

  // Key animation
  key.classList.add("active");

  setTimeout(() => {
    key.classList.remove("active");
  }, 150);

  // Play sound
  const sound = sounds[letter];

  if (sound) {
    sound.currentTime = 0;
    sound.play();
  }

  // Increase score
  score++;
  scoreText.innerText = score;
}

// Keyboard Controls
document.addEventListener("keydown", (e) => {
  const letter = e.key.toUpperCase();
  playKey(letter);
});

// Mouse Click Controls
keys.forEach(key => {
  key.addEventListener("click", () => {
    playKey(key.dataset.key);
  });
});