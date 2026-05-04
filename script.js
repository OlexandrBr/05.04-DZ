const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

function drawAxes() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Фон
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Сітка
  ctx.strokeStyle = "#dddddd";
  ctx.lineWidth = 1;

  for (let x = 0; x <= canvas.width; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  for (let y = 0; y <= canvas.height; y += 50) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Осі
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 2;

  // X
  ctx.beginPath();
  ctx.moveTo(0, canvas.height / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.stroke();

  // Y
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke();
}

function drawGraph(functionType) {
  drawAxes();

  let color = "blue";

  if (functionType === "quadratic") {
    color = "red";
  }

  if (functionType === "trigonometric") {
    color = "green";
  }

  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;

  for (let x = -450; x <= 450; x++) {
    let y;

    if (functionType === "linear") {
      y = 0.5 * x + 20;
    }

    if (functionType === "quadratic") {
      y = 0.01 * x * x;
    }

    if (functionType === "trigonometric") {
      y = Math.cos(x * 0.05) * 100;
    }

    const canvasX = canvas.width / 2 + x;
    const canvasY = canvas.height / 2 - y;

    if (x === -450) {
      ctx.moveTo(canvasX, canvasY);
    } else {
      ctx.lineTo(canvasX, canvasY);
    }
  }

  ctx.stroke();
}

// Стартова рамка
drawAxes();