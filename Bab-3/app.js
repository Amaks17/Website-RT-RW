// ======== DOM Manipulation ========

// 1️⃣ Ubah teks judul dengan DOM
document.getElementById("changeTitleBtn").addEventListener("click", () => {
  const title = document.getElementById("welcomeTitle");
  title.textContent = "Selamat Datang di Website Resmi RT 05 / RW 02";
});

// 2️⃣ Tampilkan waktu saat ini dengan DOM
document.getElementById("showTimeBtn").addEventListener("click", () => {
  const timeElement = document.getElementById("timeDisplay");
  const now = new Date();
  timeElement.textContent = `Waktu saat ini: ${now.toLocaleTimeString()}`;
});

// 3️⃣ Toast / Snackbar sederhana (tanpa framework)
document.getElementById("toastBtn").addEventListener("click", () => {
  showToast("Halo! Ini adalah contoh notifikasi dari JavaScript 😊");
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = "toast show";
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}
