const target = document.getElementById("target");
const gameArea = document.getElementById("gameArea");
const info = document.getElementById("info");

let score = 0;
let timeLeft = 15;
let gameRunning = false;
let timerInterval;

// Move the target randomly inside the box
function moveTarget() {
  const x = Math.random() * (gameArea.offsetWidth - 40);
  const y = Math.random() * (gameArea.offsetHeight - 40);
  target.style.left = x + "px";
  target.style.top = y + "px";
}

// User clicked the target
target.addEventListener("click", () => {
  if (!gameRunning) return;
  score++;
  moveTarget();
});

// Start game
function startGame() {
  if (gameRunning) return;

  score = 0;
  timeLeft = 15;
  gameRunning = true;
  info.textContent = "Score: " + score + " | Time: " + timeLeft;

  moveTarget();

  timerInterval = setInterval(() => {
    timeLeft--;
    info.textContent = "Score: " + score + " | Time: " + timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

// Stop game
function endGame() {
  clearInterval(timerInterval);
  gameRunning = false;
  info.textContent = "Time's up! Final Score: " + score;
}
