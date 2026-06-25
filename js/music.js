// ============================================================
//  MUSIC.JS - Kontrol Musik (pakai file lokal)
// ============================================================

const audio = document.getElementById("bgMusic");
const musicStatus = document.getElementById("musicStatus");
const musicControl = document.getElementById("musicControl");
let musicPlaying = false;
let musicUnlocked = false;

// Cek apakah audio bisa dimuat
audio.addEventListener("loadeddata", () => {
  console.log("✅ Audio loaded successfully: assets/Eenie-Meenie.mp3");
});

audio.addEventListener("error", (e) => {
  console.error("❌ Error loading audio:", e);
  console.log("Pastikan file assets/Eenie-Meenie.mp3 ada");
});

// Fungsi toggle untuk tombol musik
function toggleMusic() {
  if (!musicUnlocked) {
    // Jika belum unlock, coba play anyway
    audio
      .play()
      .then(() => {
        musicStatus.textContent = "▶ playing";
        musicPlaying = true;
        musicUnlocked = true;
        musicControl.classList.add("visible");
        console.log("🎵 Musik diputar (unlock)");
      })
      .catch((err) => {
        console.warn("Gagal play audio:", err);
      });
    return;
  }

  if (musicPlaying) {
    audio.pause();
    musicStatus.textContent = "⏸ paused";
    musicPlaying = false;
    console.log("⏸ Musik dijeda");
  } else {
    audio
      .play()
      .then(() => {
        musicStatus.textContent = "▶ playing";
        musicPlaying = true;
        console.log("▶ Musik dilanjutkan");
      })
      .catch((err) => {
        console.warn("Gagal play audio:", err);
        musicStatus.textContent = "⏸ paused";
        musicPlaying = false;
      });
  }
}

// Event listener untuk tombol musik
musicControl.addEventListener("click", toggleMusic);

// Fungsi untuk memulai musik (dipanggil dari main.js saat unlock)
function startMusic() {
  if (musicUnlocked) return;
  musicUnlocked = true;
  musicControl.classList.add("visible");

  // Coba mainkan audio
  audio
    .play()
    .then(() => {
      musicStatus.textContent = "▶ playing";
      musicPlaying = true;
      console.log("🎵 Musik mulai diputar! (assets/Eenie-Meenie.mp3)");
    })
    .catch((err) => {
      console.warn("Autoplay diblokir oleh browser:", err);
      musicStatus.textContent = "⏸ paused";
      musicPlaying = false;
      console.log("💡 Klik tombol musik untuk memutar");
      // Tampilkan pesan bahwa user harus klik tombol musik
      alert("🎵 Klik tombol musik di pojok kanan atas untuk memutar lagu");
    });
}

// Ekspos ke global
window.startMusic = startMusic;
window.toggleMusic = toggleMusic;

console.log("🎵 Music module loaded - menggunakan assets/Eenie-Meenie.mp3");
