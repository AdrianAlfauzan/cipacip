// ============================================================
//  PAGE1.JS - Animasi Halaman 1 (I Love You)
// ============================================================

let canvas1, ctx1, w1, h1;
let particles1 = [];
let animId1 = null;
let running1 = false;

const colors1 = ["#ff4d4d", "#ff1a1a", "#ff9999", "#ffccce", "#ff007f"];

function initPage1() {
  console.log("📄 Page1 init");
  canvas1 = document.getElementById("canvas1");
  if (!canvas1) {
    console.error("Canvas1 tidak ditemukan!");
    return;
  }
  ctx1 = canvas1.getContext("2d");
  resize1();
  running1 = true;
  particles1 = [];

  if (window._heartInterval1) clearInterval(window._heartInterval1);
  window._heartInterval1 = setInterval(() => {
    if (!running1) return;
    const x = Math.random() * w1;
    const y = h1 + 20;
    const p = new Particle1(x, y, false);
    p.vy = -Math.random() * 2 - 1;
    p.vx = (Math.random() - 0.5) * 0.5;
    particles1.push(p);
  }, 150);

  animate1();

  // Hapus listener lama untuk menghindari duplikasi
  if (pages.page1._clickHandler) {
    pages.page1.removeEventListener("click", pages.page1._clickHandler);
    pages.page1.removeEventListener("touchstart", pages.page1._clickHandler);
  }

  const handler = () => {
    console.log("👉 Tap ke page2");
    if (typeof window.goToPage2 === "function") {
      window.goToPage2();
    } else {
      console.error("goToPage2 tidak ditemukan!");
    }
  };
  pages.page1._clickHandler = handler;
  pages.page1.addEventListener("click", handler);
  pages.page1.addEventListener("touchstart", handler);
}

function resize1() {
  if (!canvas1) return;
  w1 = canvas1.width = window.innerWidth;
  h1 = canvas1.height = window.innerHeight;
}

class Particle1 {
  constructor(x, y, isSpark) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * (isSpark ? 4 : 15) + 2;
    this.speedX = Math.random() * 4 - 2;
    this.speedY = Math.random() * -4 - 1;
    this.color = colors1[Math.floor(Math.random() * colors1.length)];
    this.life = 1;
    this.isSpark = isSpark;
    this.decay = Math.random() * 0.02 + 0.01;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= this.decay;
  }
  draw(ctx) {
    ctx.globalAlpha = Math.max(0, this.life);
    if (this.isSpark) {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.font = this.size * 2 + "px Arial";
      ctx.fillStyle = this.color;
      ctx.fillText("❤️", this.x, this.y);
    }
    ctx.globalAlpha = 1;
  }
}

function onMove1(e) {
  if (!running1) return;
  let x, y;
  if (e.touches) {
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
  } else {
    x = e.clientX;
    y = e.clientY;
  }
  for (let i = 0; i < 3; i++) {
    particles1.push(new Particle1(x, y, true));
    if (Math.random() > 0.85) particles1.push(new Particle1(x, y, false));
  }
}

// Hapus listener lama sebelum menambahkan baru
pages.page1.removeEventListener("mousemove", onMove1);
pages.page1.removeEventListener("touchmove", onMove1);
pages.page1.addEventListener("mousemove", onMove1);
pages.page1.addEventListener("touchmove", onMove1);

function animate1() {
  if (!running1) return;
  ctx1.fillStyle = "rgba(10, 0, 5, 0.2)";
  ctx1.fillRect(0, 0, w1, h1);

  for (let i = particles1.length - 1; i >= 0; i--) {
    particles1[i].update();
    particles1[i].draw(ctx1);
    if (particles1[i].life <= 0) {
      particles1.splice(i, 1);
    }
  }
  animId1 = requestAnimationFrame(animate1);
}

function stopPage1() {
  console.log("🛑 Page1 stop");
  running1 = false;
  if (animId1) {
    cancelAnimationFrame(animId1);
    animId1 = null;
  }
  if (window._heartInterval1) {
    clearInterval(window._heartInterval1);
    window._heartInterval1 = null;
  }
  if (pages.page1._clickHandler) {
    pages.page1.removeEventListener("click", pages.page1._clickHandler);
    pages.page1.removeEventListener("touchstart", pages.page1._clickHandler);
    pages.page1._clickHandler = null;
  }
}

// Ekspos ke global
window.initPage1 = initPage1;
window.stopPage1 = stopPage1;

console.log("📄 Page1 module loaded");
