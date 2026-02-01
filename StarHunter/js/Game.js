let score = 0;
let gameStarted = false;
let gameOver = false;
let gameWon = false;
const targetScore = 50;

// ===================
// Educational Question 
// ===================
let num1 = 0;
let num2 = 0;
let correctAnswer = 0;
let currentQuestion = "";

function generateQuestion() {
  num1 = Math.floor(Math.random() * 5) + 1; // 1 - 5
  num2 = Math.floor(Math.random() * 5) + 1; // 1 - 5
  correctAnswer = num1 + num2;
  currentQuestion = `${num1} + ${num2} = ?`;
}

function generateStarsForQuestion(canvas) {
  stars.length = 0; // delete old stars

  // right star
  createStar(canvas, correctAnswer);

  // wrong stars 
  while (stars.length < 5) {
    let wrongNumber = Math.floor(Math.random() * 10) + 1;

    if (wrongNumber !== correctAnswer) {
      createStar(canvas, wrongNumber);
    }
  }
}

// ===================
// Mistakes
// ===================
let mistakes = 0;

// ===================
// Update
// ===================
function updateGame(keys, canvas) {
    if (!gameStarted || gameOver || gameWon) return;

  updatePlayer(keys, canvas);

  for (let i = stars.length - 1; i >= 0; i--) {
    stars[i].lifetime--;

    if (stars[i].lifetime <= 0) {
      stars.splice(i, 1);
      continue;
    }

   // Check collision with player
if (isColliding(player, stars[i]) && !stars[i].collected) {
  stars[i].collected = true;

  //  Correct answer
  if (stars[i].number === correctAnswer) {
    score += correctAnswer;
    collectSound.currentTime = 0;
    collectSound.play();
     //  Win condition
  if (score >= targetScore) {
    gameWon = true;
  }
  }
  // Wrong answer
  else {
    mistakes++;
    // Lose condition
        if (mistakes >= 3) {
         gameOver = true;
        }
         wrongSound.currentTime = 0;
        wrongSound.play();

  }

  // Generate new question and stars
  generateQuestion();
  generateStarsForQuestion(canvas);
  break; 
}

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
// Draw
// ===================
function drawGame(ctx, canvas) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "red";
ctx.font = "18px Arial";
ctx.fillText("Mistakes: " + mistakes + " / 3", 20, 90);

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

  if (gameWon) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "lightgreen";
  ctx.font = "40px Arial";
  ctx.textAlign = "center";
  ctx.fillText("You Win! 🎉", canvas.width / 2, canvas.height / 2);

  ctx.font = "20px Arial";
  ctx.fillText(
    "You reached " + targetScore + " points",
    canvas.width / 2,
    canvas.height / 2 + 40
  );

  ctx.textAlign = "left";
  return;
}

  // Draw Question
 ctx.fillStyle = "yellow";
 ctx.font = "26px Arial";
 ctx.fillText(currentQuestion, canvas.width / 2 - 80, 40);


  ctx.fillStyle = "white";
  ctx.font = "24px Arial";
  ctx.fillText("Star Hunter", 20, 30);
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 20, 60);

  ctx.drawImage(playerImage, player.x, player.y, player.width, player.height);

  stars.forEach(star => {
    const w = star.width * star.scale;
    const h = star.height * star.scale;

    ctx.drawImage(
      starImage,
      star.x - (w - star.width) / 2,
      star.y - (h - star.height) / 2,
      w,
      h
    );

    // Draw star number
ctx.fillStyle = "black";
ctx.font = "16px Arial";
ctx.textAlign = "center";
ctx.fillText(
  star.number,
  star.x + star.width / 2,
  star.y + star.height / 2 + 6
);
ctx.textAlign = "left";


if (gameOver) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "red";
  ctx.font = "40px Arial";
  ctx.textAlign = "center";
  ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2);

  ctx.font = "20px Arial";
  ctx.fillText("You made 3 mistakes", canvas.width / 2, canvas.height / 2 + 40);

  ctx.textAlign = "left";
  return;
}

  });
}
