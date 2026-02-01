// ===================
// Stars
// ===================
const stars = [];

function createStar(canvas, number) {
  const star = {
    x: Math.random() * (canvas.width - 32),
y: Math.random() * (canvas.height - 150) + 120, // لحتى اخلي مكان للسؤال والنجوم ما تيجي فوقه
    width: 32,
    height: 32,
    collected: false,
    scale: 1,
    number: number 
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
