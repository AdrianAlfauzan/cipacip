// ============================================================
//  MAIN.JS - Page 0 (Sandi) & Page Management
// ============================================================

const CORRECT_CODE = "221103";

// Referensi halaman
const pages = {
  page0: document.getElementById("page0"),
  page1: document.getElementById("page1"),
  page2: document.getElementById("page2"),
};

let currentPage = "page0";221103
let birthdayDigits = [];

const digitSlots = document.querySelectorAll(".digit-slot");
const errorMsg = document.getElementById("errorMsg");

// ── Update Display ──
function updateDisplay() {
  digitSlots.forEach((slot, i) => {
    if (i < birthdayDigits.length) {
      slot.textContent = birthdayDigits[i];
      slot.classList.add("filled");
    } else {
      slot.textContent = "_";
      slot.classList.remove("filled");
    }
  });
  digitSlots.forEach((slot, i) => {
    slot.classList.toggle("active-slot", i === birthdayDigits.length);
  });
  const submitBtn = document.getElementById("submitBtn");
  if (birthdayDigits.length === 6) {
    submitBtn.classList.add("active");
  } else {
    submitBtn.classList.remove("active");
  }
  errorMsg.classList.remove("show");
  digitSlots.forEach((s) => s.classList.remove("error-shake"));
}

// ── Number buttons ──
document.querySelectorAll(".num-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (birthdayDigits.length >= 6) return;
    birthdayDigits.push(btn.dataset.value);
    updateDisplay();
  });
});

// ── Backspace ──
document.getElementById("backBtn").addEventListener("click", () => {
  if (birthdayDigits.length > 0) {
    birthdayDigits.pop();
    updateDisplay();
  }
});

// ── Keyboard support ──
document.addEventListener("keydown", (e) => {
  if (currentPage !== "page0") return;
  if (e.key >= "0" && e.key <= "9") {
    if (birthdayDigits.length < 6) {
      birthdayDigits.push(e.key);
      updateDisplay();
    }
    e.preventDefault();
  } else if (e.key === "Backspace") {
    if (birthdayDigits.length > 0) {
      birthdayDigits.pop();
      updateDisplay();
    }
    e.preventDefault();
  } else if (e.key === "Enter") {
    if (birthdayDigits.length === 6) {
      verifyAndUnlock();
    }
    e.preventDefault();
  }
});

// ── Submit ──
document.getElementById("submitBtn").addEventListener("click", () => {
  if (birthdayDigits.length === 6) {
    verifyAndUnlock();
  }
});

// ── Verify Sandi ──
function verifyAndUnlock() {
  const input = birthdayDigits.join("");
  console.log("Sandi dimasukkan:", input);
  console.log("Sandi yang benar:", CORRECT_CODE);

  if (input === CORRECT_CODE) {
    console.log("✅ Sandi BENAR!");
    // Panggil fungsi startMusic dari music.js
    if (typeof startMusic === "function") {
      startMusic();
    } else {
      console.warn("startMusic tidak ditemukan, coba langsung mainkan audio");
      // Fallback: mainkan audio langsung
      const audio = document.getElementById("bgMusic");
      audio.play().catch((e) => console.log("Autoplay blocked, but user can click play"));
      document.getElementById("musicControl").classList.add("visible");
    }
    goToPage1();
  } else {
    console.log("❌ Sandi SALAH!");
    errorMsg.classList.add("show");
    digitSlots.forEach((s) => {
      s.classList.add("error-shake");
      setTimeout(() => s.classList.remove("error-shake"), 500);
    });
    setTimeout(() => {
      birthdayDigits = [];
      updateDisplay();
      errorMsg.classList.remove("show");
    }, 600);
  }
}

// ── Format Birthday ──
function formatBirthday(digits) {
  if (!digits || digits.length !== 6) return "·· ·· ··";
  return digits.slice(0, 2).join("") + " · " + digits.slice(2, 4).join("") + " · " + digits.slice(4, 6).join("");
}

// ── Page Transitions ──
function goToPage1() {
  const formatted = formatBirthday(CORRECT_CODE.split(""));
  document.getElementById("birthdayDisplay1").textContent = formatted;
  document.getElementById("birthdayDisplay2").textContent = formatted;

  pages.page0.classList.remove("active");
  pages.page0.style.display = "none";

  pages.page1.style.display = "block";
  requestAnimationFrame(() => {
    pages.page1.classList.add("active");
    if (typeof initPage1 === "function") {
      initPage1();
    } else {
      console.warn("initPage1 tidak ditemukan");
    }
  });

  currentPage = "page1";
}

// Fungsi goToPage2 yang dipanggil dari page1.js
function goToPage2() {
  pages.page1.classList.remove("active");
  pages.page1.style.display = "none";
  if (typeof stopPage1 === "function") {
    stopPage1();
  }

  pages.page2.style.display = "block";
  requestAnimationFrame(() => {
    pages.page2.classList.add("active");
    if (typeof initPage2 === "function") {
      initPage2();
    } else {
      console.warn("initPage2 tidak ditemukan");
    }
  });

  currentPage = "page2";
}

// ── Ekspos fungsi ke global ──
window.goToPage2 = goToPage2;
window.formatBirthday = formatBirthday;
window.verifyAndUnlock = verifyAndUnlock;

// ── Background Hearts untuk Page 0 ──
(function initBgHearts() {
  const container = document.getElementById("bgHearts");
  const symbols = ["♥", "♡", "❤"];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement("span");
    el.className = "bg-heart";
    el.textContent = symbols[i % symbols.length];
    el.style.left = Math.random() * 100 + "%";
    el.style.fontSize = Math.random() * 1.8 + 0.6 + "rem";
    el.style.animationDuration = Math.random() * 20 + 15 + "s";
    el.style.animationDelay = Math.random() * 20 + "s";
    el.style.opacity = Math.random() * 0.08 + 0.02;
    container.appendChild(el);
  }
})();

// ── Init ──
updateDisplay();
console.log("💖 Masukkan sandi 221103 untuk membuka.");
console.log("Ketik 221103 lalu tekan Enter atau tombol Unlock");
