// ============================================================
//  MODAL.JS - Zoom foto di Page 2
// ============================================================

const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const heartPhotoWrapper = document.getElementById("heartPhotoWrapper");

// Fungsi untuk membuka modal zoom
function openModal() {
  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden"; // disable scroll
}

// Fungsi untuk menutup modal zoom
function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// Event listener untuk klik pada foto love
if (heartPhotoWrapper) {
  heartPhotoWrapper.addEventListener("click", (e) => {
    e.stopPropagation();
    openModal();
  });

  // Support untuk touch
  heartPhotoWrapper.addEventListener("touchstart", (e) => {
    // Biarkan click handler yang menangani
  });
}

// Event listener untuk tombol close
if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

// Event listener untuk klik di luar modal (background)
if (modalOverlay) {
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });
}

// Keyboard support (ESC untuk close)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
    closeModal();
  }
});

// Close modal saat layar di-swipe (untuk mobile)
let touchStartY = 0;
let touchEndY = 0;

modalOverlay.addEventListener("touchstart", (e) => {
  touchStartY = e.changedTouches[0].screenY;
});

modalOverlay.addEventListener("touchend", (e) => {
  touchEndY = e.changedTouches[0].screenY;
  const diff = touchStartY - touchEndY;
  // Jika swipe ke bawah lebih dari 50px, close modal
  if (diff < -50) {
    closeModal();
  }
});

console.log("📸 Modal zoom loaded - tap foto untuk melihat detail");
