const canvas = document.getElementById("slashCanvas");
const ctx = canvas.getContext("2d");

let points = [];
const maxAge = 8;
let animationFrame = null;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

window.addEventListener("mousemove", (e) => {
  points.push({ x: e.clientX, y: e.clientY, age: 0 });
  if (animationFrame === null) {
    animationFrame = requestAnimationFrame(animate);
  }
});

function animate() {
  animationFrame = null;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = points.length - 1; i >= 0; i--) {
    points[i].age++;
    if (points[i].age > maxAge) {
      points.splice(i, 1);
    }
  }

  if (points.length > 2) {
    ctx.shadowColor = "rgba(255, 0, 127, 1)";
    ctx.shadowBlur = 3;
    ctx.fillStyle = "rgba(255, 180, 220, 0.95)";

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);

    for (let i = 1; i < points.length - 1; i++) {
      const ageFactor = 1;
      const thickness = 1;

      const dx = points[i + 1].x - points[i].x;
      const dy = points[i + 1].y - points[i].y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;

      const xc = (points[i].x + points[i + 1].x) / 2 + nx * thickness;
      const yc = (points[i].y + points[i + 1].y) / 2 + ny * thickness;
      ctx.quadraticCurveTo(
        points[i].x + nx * thickness,
        points[i].y + ny * thickness,
        xc,
        yc,
      );
    }

    const tip = points[points.length - 1];
    ctx.lineTo(tip.x, tip.y);

    for (let i = points.length - 2; i > 0; i--) {
      const ageFactor = 1 - points[i].age / maxAge;
      const thickness = 10 * ageFactor * (i / points.length);

      const dx = points[i + 1].x - points[i].x;
      const dy = points[i + 1].y - points[i].y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;

      const xc = (points[i].x + points[i - 1].x) / 2 - nx * thickness;
      const yc = (points[i].y + points[i - 1].y) / 2 - ny * thickness;
      ctx.quadraticCurveTo(
        points[i].x - nx * thickness,
        points[i].y - ny * thickness,
        xc,
        yc,
      );
    }

    ctx.closePath();
    ctx.fill();
  }

  if (points.length > 0) {
    animationFrame = requestAnimationFrame(animate);
  }
}
