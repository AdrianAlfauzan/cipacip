// ============================================================
//  PAGE2.JS - Animasi Halaman 2 (For You)
// ============================================================

let canvas2, ctx2, w2, h2;
let particles2 = [];
let animId2 = null;
let running2 = false;

const colors2 = [
  { r: 255, g: 51, b: 102 },
  { r: 255, g: 102, b: 153 },
  { r: 255, g: 26, b: 26 },
  { r: 255, g: 204, b: 204 },
  { r: 255, g: 215, b: 0 },
];

function initPage2() {
  console.log("📄 Page2 init");
  canvas2 = document.getElementById("canvas2");
  if (!canvas2) {
    console.error("Canvas2 tidak ditemukan!");
    return;
  }
  ctx2 = canvas2.getContext("2d");
  resize2();
  running2 = true;
  particles2 = [];

  if (window._heartInterval2) clearInterval(window._heartInterval2);
  window._heartInterval2 = setInterval(() => {
    if (!running2) return;
    const x = Math.random() * w2;
    const y = h2 + 20;
    const p = new Particle2(x, y, false);
    p.vy = -Math.random() * 2 - 1;
    p.vx = (Math.random() - 0.5) * 0.6;
    particles2.push(p);
  }, 100);

  animate2();

  // Hapus listener lama
  if (pages.page2._burstHandler) {
    pages.page2.removeEventListener("click", pages.page2._burstHandler);
    pages.page2.removeEventListener("touchstart", pages.page2._burstHandler);
  }
  if (pages.page2._moveHandler2) {
    pages.page2.removeEventListener("mousemove", pages.page2._moveHandler2);
    pages.page2.removeEventListener("touchmove", pages.page2._moveHandler2);
  }

  const burstHandler = (e) => {
    if (!running2) return;
    let x, y;
    if (e.touches) {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    } else {
      x = e.clientX;
      y = e.clientY;
    }
    createBurst2(x, y, 30);
  };
  pages.page2._burstHandler = burstHandler;
  pages.page2.addEventListener("click", burstHandler);
  pages.page2.addEventListener("touchstart", burstHandler);

  const moveHandler2 = (e) => {
    if (!running2) return;
    let x, y;
    if (e.touches) {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    } else {
      x = e.clientX;
      y = e.clientY;
    }
    particles2.push(new Particle2(x, y, true));
    if (Math.random() > 0.7) particles2.push(new Particle2(x, y, false));
  };
  pages.page2._moveHandler2 = moveHandler2;
  pages.page2.addEventListener("mousemove", moveHandler2);
  pages.page2.addEventListener("touchmove", moveHandler2);
}

function resize2() {
  if (!canvas2) return;
  w2 = canvas2.width = window.innerWidth;
  h2 = canvas2.height = window.innerHeight;
}

function drawHeart2(ctx, x, y, size, colorObj, alpha, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(size, size);
  ctx.fillStyle = `rgba(${colorObj.r}, ${colorObj.g}, ${colorObj.b}, ${alpha})`;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(0, -3, -5, -3, -5, 0);
  ctx.bezierCurveTo(-5, 3, 0, 5, 0, 8);
  ctx.bezierCurveTo(0, 5, 5, 3, 5, 0);
  ctx.bezierCurveTo(5, -3, 0, -3, 0, 0);
  ctx.fill();
  ctx.restore();
}

class Particle2 {
  constructor(x, y, isSpark = false) {
    this.x = x;
    this.y = y;
    this.isSpark = isSpark;
    this.size = isSpark ? Math.random() * 2 + 0.5 : Math.random() * 2 + 1;
    this.colorObj = colors2[Math.floor(Math.random() * colors2.length)];
    const angle = Math.random() * Math.PI * 2;
    const velocity = isSpark ? Math.random() * 5 + 2 : Math.random() * 3 + 1;
    this.vx = Math.cos(angle) * velocity;
    this.vy = Math.sin(angle) * velocity;
    this.life = 1;
    this.decay = isSpark ? Math.random() * 0.03 + 0.02 : Math.random() * 0.01 + 0.005;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.1;
  }
  update() {
    this.vx *= 0.95;
    this.vy *= 0.95;
    this.vy -= 0.05;
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
    this.life -= this.decay;
  }
  draw(ctx) {
    if (this.life <= 0) return;
    if (this.isSpark) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.colorObj.r}, ${this.colorObj.g}, ${this.colorObj.b}, ${this.life})`;
      ctx.fill();
    } else {
      drawHeart2(ctx, this.x, this.y, this.size, this.colorObj, this.life, this.rotation);
    }
  }
}

function createBurst2(x, y, amount) {
  for (let i = 0; i < amount; i++) {
    particles2.push(new Particle2(x, y, false));
    particles2.push(new Particle2(x, y, true));
  }
}

function animate2() {
  if (!running2) return;
  ctx2.globalCompositeOperation = "source-over";
  ctx2.fillStyle = "rgba(10, 0, 5, 0.2)";
  ctx2.fillRect(0, 0, w2, h2);
  ctx2.globalCompositeOperation = "lighter";

  for (let i = particles2.length - 1; i >= 0; i--) {
    particles2[i].update();
    particles2[i].draw(ctx2);
    if (particles2[i].life <= 0) {
      particles2.splice(i, 1);
    }
  }
  animId2 = requestAnimationFrame(animate2);
}

function stopPage2() {
  console.log("🛑 Page2 stop");
  running2 = false;
  if (animId2) {
    cancelAnimationFrame(animId2);
    animId2 = null;
  }
  if (window._heartInterval2) {
    clearInterval(window._heartInterval2);
    window._heartInterval2 = null;
  }
  if (pages.page2._burstHandler) {
    pages.page2.removeEventListener("click", pages.page2._burstHandler);
    pages.page2.removeEventListener("touchstart", pages.page2._burstHandler);
    pages.page2._burstHandler = null;
  }
  if (pages.page2._moveHandler2) {
    pages.page2.removeEventListener("mousemove", pages.page2._moveHandler2);
    pages.page2.removeEventListener("touchmove", pages.page2._moveHandler2);
    pages.page2._moveHandler2 = null;
  }
}

// Ekspos ke global
window.initPage2 = initPage2;
window.stopPage2 = stopPage2;

console.log("📄 Page2 module loaded");
