const canvas = document.getElementById('fx');
const ctx = canvas.getContext('2d');
let W = canvas.width = window.innerWidth;
let H = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
});

const particles = [];
function rand(min, max) { return Math.random() * (max - min) + min; }

class Particle {
  constructor(x, y, color, vy, angle, life) {
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * rand(1, 5);
    this.vy = vy || rand(-6, -2);
    this.life = life || rand(40, 100);
    this.age = 0;
    this.color = color;
    this.size = rand(1.5, 3.5);
  }
  update() { this.vy += 0.08; this.x += this.vx; this.y += this.vy; this.age++; }
  draw() {
    ctx.globalAlpha = Math.max(0, 1 - this.age / this.life);
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function explode(x, y, color, count = 40) {
  for (let i = 0; i < count; i++)
    particles.push(new Particle(x, y, color, rand(-6, -2), rand(0, Math.PI * 2), rand(60, 140)));
}

function loop() {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(6,12,24,0.12)';
  ctx.fillRect(0, 0, W, H);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.update();
    p.draw();
    if (p.age > p.life) particles.splice(i, 1);
  }
  requestAnimationFrame(loop);
}
loop();

// Firework button
document.getElementById('sparkBtn').addEventListener('click', () => {
  for (let i = 0; i < 6; i++) {
    const x = rand(100, W - 100);
    const y = rand(120, H / 2);
    const c = `hsl(${Math.floor(rand(0, 360))} ${Math.floor(rand(70, 95))}% ${Math.floor(rand(45, 65))}%)`;
    explode(x, y, c, 80);
  }
});

// Diya button
let diyaLit = true;
const flame = document.getElementById('flame');
document.getElementById('diyaBtn').addEventListener('click', () => {
  diyaLit = !diyaLit;
  flame.style.opacity = diyaLit ? '1' : '0.08';
});

// Share button
document.getElementById('shareBtn').addEventListener('click', async () => {
  const text = `Happy Diwali! May your life be full of light, joy and prosperity. ✨`;
  try {
    await navigator.clipboard.writeText(text);
    alert('Greeting copied to clipboard!');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    alert('Greeting copied to clipboard!');
  }
});

// Auto fireworks on load
window.addEventListener('load', () => {
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      const x = rand(120, W - 120);
      const y = rand(80, H / 2.4);
      const c = `hsl(${Math.floor(rand(0,360))} ${Math.floor(rand(70,95))}% ${Math.floor(rand(45,65))}%)`;
      explode(x, y, c, 70);
    }, i * 350);
  }
});
