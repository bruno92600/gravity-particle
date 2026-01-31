const canvas = document.getElementById("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext("2d");

let circles = [];
let smallCircles = [];
const amountOfCircles = 25;
const maxRadiusSize = 10;
const yStartScaling = 500;
const speedScaler = 1;
const friction = 0.9;
const smallCircleXSpeed = 5;
const smallCircleYSpeed = 5;
const smallCircleMaxRadius = 2;
const amountOfSmallCircles = 25;
const lifetime = 100;

class filledCircle {
  constructor(x, y, dx, dy, r, lifetime) {
    this.x = x;
    this.dx = dx;
    this.y = y;
    this.dy = dy;
    this.r = r;
    this.lifetime = lifetime;
  }

  draw() {
    const alpha = this.lifetime / lifetime;
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha - 0.5})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI, false);
    ctx.fill();
  }

  update() {
    this.x += this.dx;
    this.y += this.dy;

    this.lifetime -= 1;
  }
}

class Circle {
  constructor(x, y, dy, r) {
    this.x = x;
    this.y = y;
    this.dy = dy;
    this.r = r;
    this.originalY = y;
  }

  draw() {
    ctx.strokeStyle = "white";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI, false);
    ctx.stroke();
  }

  update() {
    if (this.dy < 2 && this.dy > -2 && this.y + 10 > canvas.height - this.r) {
      this.y = this.originalY;
    }

    if (this.y > canvas.height - this.r) {
      this.dy = -this.dy * 0.9;
      this.y = canvas.height - this.r;

      for (let i = 0; i < amountOfSmallCircles; i++) {
        const randomRadius = Math.random() * smallCircleMaxRadius;
        const randomXSpeed = (Math.random() - 0.5) * smallCircleXSpeed;
        const randomYSpeed = -Math.random() * smallCircleYSpeed;
        smallCircles.push(
          new filledCircle(
            this.x,
            this.y,
            randomXSpeed,
            randomYSpeed,
            randomRadius,
            lifetime,
          ),
        );
      }
    }

    this.dy += 1;

    this.y += this.dy;
  }
}

for (let i = 0; i < amountOfCircles; i++) {
  const randomRadius = Math.random() * maxRadiusSize;
  const randomX =
    Math.random() * (canvas.width - 2 * randomRadius) + randomRadius;
  const randomY = -Math.random() * yStartScaling;
  const randomDy = Math.random() * speedScaler;
  circles.push(new Circle(randomX, randomY, randomDy, randomRadius));
}

const animate = () => {
  requestAnimationFrame(animate);

  ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  circles.forEach((circle) => {
    circle.update();
    circle.draw();
  });

  smallCircles = smallCircles.filter(smallCircle => smallCircle.lifetime > 0);

  smallCircles.forEach((circle) => {
    circle.update();
    circle.draw();
  });
};

animate();
