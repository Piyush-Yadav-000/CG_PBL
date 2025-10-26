const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

let pedalAngle = 0;
let spokeAngle = 0;
let xPos = 50;

function drawBackground() {
  // Sky
  ctx.fillStyle = "#b3ecff";
  ctx.fillRect(0, 0, 800, 200);

  // Sun
  ctx.beginPath();
  ctx.fillStyle = "yellow";
  ctx.arc(720, 60, 40, 0, Math.PI * 2);
  ctx.fill();

  // Hills
  ctx.fillStyle = "lightgreen";
  ctx.beginPath();
  ctx.ellipse(200, 230, 180, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "green";
  ctx.beginPath();
  ctx.ellipse(500, 240, 220, 80, 0, 0, Math.PI * 2);
  ctx.fill();

  // Grass
  ctx.fillStyle = "green";
  ctx.fillRect(0, 250, 800, 400);

  // Soil
  ctx.fillStyle = "#8b4513";
  ctx.fillRect(0, 400, 800, 480);
}

function drawWheel(x, y, r, angle) {
  // Outer tire
  ctx.beginPath();
  ctx.fillStyle = "black";
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  // Inner hub
  ctx.beginPath();
  ctx.fillStyle = "gray";
  ctx.arc(x, y, r - 5, 0, Math.PI * 2);
  ctx.fill();

  // Spokes
  ctx.strokeStyle = "white";
  for (let a = 0; a < 360; a += 45) {
    const rad = (a + angle) * Math.PI / 180;
    const x1 = x + (r - 5) * Math.cos(rad);
    const y1 = y + (r - 5) * Math.sin(rad);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }
}

function drawCycleAndRider(x, y, pedalAngle, spokeAngle) {
  const wheelRadius = 25;
  drawWheel(x, y, wheelRadius, spokeAngle);
  drawWheel(x + 100, y, wheelRadius, spokeAngle);

  // Frame
  ctx.strokeStyle = "red";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 50, y - 40);
  ctx.lineTo(x + 100, y);
  ctx.moveTo(x + 25, y);
  ctx.lineTo(x + 75, y);
  ctx.moveTo(x + 50, y - 40);
  ctx.lineTo(x + 50, y);
  ctx.stroke();

  // Seat
  ctx.fillStyle = "blue";
  ctx.fillRect(x + 35, y - 55, 15, 5);

  // Handle
  ctx.strokeStyle = "cyan";
  ctx.beginPath();
  ctx.moveTo(x + 100, y);
  ctx.lineTo(x + 115, y - 35);
  ctx.lineTo(x + 130, y - 35);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 130, y - 35, 3, 0, Math.PI * 2);
  ctx.fillStyle = "cyan";
  ctx.fill();

  // Pedal
  const crankX = x + 50;
  const crankY = y;
  const pedalLen = 15;
  const px = crankX + pedalLen * Math.cos(pedalAngle * Math.PI / 180);
  const py = crankY + pedalLen * Math.sin(pedalAngle * Math.PI / 180);
  ctx.strokeStyle = "white";
  ctx.beginPath();
  ctx.moveTo(crankX, crankY);
  ctx.lineTo(px, py);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(px, py, 3, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.fill();

  // Rider
  const bx = x + 45;
  const by = y - 70;

  // Head
  ctx.beginPath();
  ctx.fillStyle = "magenta";
  ctx.ellipse(bx, by - 20, 10, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = "black";
  ctx.beginPath();
  ctx.ellipse(bx - 4, by - 23, 2, 2, 0, 0, Math.PI * 2);
  ctx.ellipse(bx + 4, by - 23, 2, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.strokeStyle = "blue";
  ctx.beginPath();
  ctx.moveTo(bx, by - 10);
  ctx.lineTo(bx, by + 15);
  ctx.stroke();

  // Arms
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(x + 105, y - 25);
  ctx.stroke();

  // Legs
  const kneeY = by + 10 + 5 * Math.sin(pedalAngle * Math.PI / 180);
  ctx.strokeStyle = "black";
  ctx.beginPath();
  ctx.moveTo(bx, by + 15);
  ctx.lineTo(bx, kneeY);
  ctx.lineTo(px, py);
  ctx.stroke();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBackground();
  drawCycleAndRider(xPos, 370, pedalAngle, spokeAngle);

  pedalAngle = (pedalAngle + 10) % 360;
  spokeAngle = (spokeAngle + 15) % 360;
  xPos += 2;
  if (xPos > 800) xPos = -120;

  requestAnimationFrame(animate);
}

animate();
