// ===================
// Player
// ===================
const player = {
  x: 380,
  y: 280,
  width: 40,
  height: 40,
  speed: 5
};

function updatePlayer(keys, canvas) {
  if (keys["ArrowUp"]) player.y -= player.speed;
  if (keys["ArrowDown"]) player.y += player.speed;
  if (keys["ArrowLeft"]) player.x -= player.speed;
  if (keys["ArrowRight"]) player.x += player.speed;

  // Prevent leaving canvas
  player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
  player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));
}
