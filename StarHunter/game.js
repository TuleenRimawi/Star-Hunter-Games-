const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
let gameStarted = false;


// ===================
// Sound
// ===================
const collectSound = new Audio("assets/collect.wav");

// ===================
// Background Image
// ===================
const bgImage = new Image();
bgImage.src = "assets/back.png";

// ===================
// Player Image
// ===================
const playerImage = new Image();
playerImage.src = "assets/player.png";

// ===================
// Player object
// ===================
const player = {
  x: 380,
  y: 280,
  width: 40,
  height: 40,
  speed: 5
};

// ===================
// Keyboard input
// ===================
const keys = {};

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;

  if (e.key === "Enter") {
    gameStarted = true;
  }
});

window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});


// ===================
// Star Image
// ===================
const starImage = new Image();
starImage.src = "assets/star.png";

// ===================
// Stars
// ===================
const stars = [];

function createStar() {
  const star = {
    x: Math.random() * (canvas.width - 32),
    y: Math.random() * (canvas.height - 32),
    width: 32,
    height: 32,
    lifetime: Math.random() * 300 + 180,
    collected: false,
    scale: 1
  };
  stars.push(star);
}

function isColliding(player, star) {
  return (
    player.x < star.x + star.width &&
    player.x + player.width > star.x &&
    player.y < star.y + star.height &&
    player.y + player.height > star.y
  );
}


// ==============
// Score
// ==============
let score = 0;

// ===================
// Update game logic
// ===================
function update() {
      if (!gameStarted) return;

  // Player movement
  if (keys["ArrowUp"]) player.y -= player.speed;
  if (keys["ArrowDown"]) player.y += player.speed;
  if (keys["ArrowLeft"]) player.x -= player.speed;
  if (keys["ArrowRight"]) player.x += player.speed;

  // Prevent leaving canvas
  player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
  player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));

  // Update stars lifetime
  for (let i = stars.length - 1; i >= 0; i--) {
    stars[i].lifetime--;

    // Remove star if time ended
    if (stars[i].lifetime <= 0) {
      stars.splice(i, 1);
      continue;
    }

    // Check collision with player
   // Collision with player
if (isColliding(player, stars[i]) && !stars[i].collected) {
  stars[i].collected = true;
  score++;
  //sound part 
  collectSound.currentTime = 0;
  collectSound.play();
}

    // Animate collected star
if (stars[i].collected) {
  stars[i].scale += 0.05;
  stars[i].lifetime -= 5;

  if (stars[i].lifetime <= 0) {
    stars.splice(i, 1);
  }
}

  }
}


// ===================
// Draw everything
// ===================
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Background
  ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);

if (!gameStarted) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  ctx.font = "30px Arial";
  ctx.textAlign = "center";
  ctx.fillText("Star Hunter", canvas.width / 2, canvas.height / 2 - 80);

  ctx.font = "20px Arial";
  ctx.fillText("Use arrow keys to move", canvas.width / 2, canvas.height / 2 - 20);
  ctx.fillText("Collect stars to gain score", canvas.width / 2, canvas.height / 2 + 10);
  ctx.fillText("Press ENTER to start", canvas.width / 2, canvas.height / 2 + 60);

  ctx.textAlign = "left";
  return;
}

  // Title
  ctx.fillStyle = "white";
  ctx.font = "24px Arial";
  ctx.fillText("Star Hunter", 20, 30);
  ctx.font = "20px Arial";
ctx.fillText("Score: " + score, 20, 60);


  // Player
ctx.drawImage(
  playerImage,
  player.x,
  player.y,
  player.width,
  player.height
);


  // Stars
  stars.forEach(star => {
  const sizeW = star.width * star.scale;
  const sizeH = star.height * star.scale;

  ctx.drawImage(
    starImage,
    star.x - (sizeW - star.width) / 2,
    star.y - (sizeH - star.height) / 2,
    sizeW,
    sizeH
  );
});


}

// ===================
// Game loop
// ===================
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// Create stars every 2 seconds
setInterval(createStar, 2000);

gameLoop();



