const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ===================
// Input
// ===================
const keys = {};

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;

  if (e.key === "Enter" && !gameStarted) {
    gameStarted = true;
    generateQuestion();
    generateStarsForQuestion(canvas); 
  }
});

window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

// ===================
// Game loop
// ===================
function gameLoop() {
  updateGame(keys, canvas);
  drawGame(ctx, canvas);
  requestAnimationFrame(gameLoop);
}

gameLoop();
