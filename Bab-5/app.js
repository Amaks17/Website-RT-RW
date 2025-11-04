// ===== REGISTER =====
const regForm = document.getElementById("registerForm");
if (regForm) {
  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = regName.value.trim();
    const username = regUsername.value.trim();
    const password = regPassword.value.trim();
    const role = regRole.value;

    let users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.username === username)) {
      alert("Username sudah digunakan!");
      return;
    }

    users.push({ name, username, password, role });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registrasi berhasil! Silakan login.");
    window.location.href = "login.html";
  });
}

// ===== LOGIN =====
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
      alert("Username atau password salah!");
      return;
    }

    localStorage.setItem("loggedUser", JSON.stringify(user));
    if (user.role === "admin") {
      window.location.href = "dashboard.html";
    } else {
      window.location.href = "dashboard_user.html";
    }
  });
}

// ===== DASHBOARD ADMIN =====
if (window.location.pathname.includes("dashboard.html")) {
  const admin = JSON.parse(localStorage.getItem("loggedUser") || "{}");
  if (!admin.username || admin.role !== "admin") {
    window.location.href = "login.html";
  }
  document.getElementById("adminName").textContent = admin.name;

  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
  });

  const announceForm = document.getElementById("announceForm");
  const announceList = document.getElementById("announceList");
  let announcements = JSON.parse(localStorage.getItem("announcements") || "[]");

  function renderAnnouncements() {
    announceList.innerHTML = announcements.map(a => `<li><strong>${a.title}</strong><br>${a.desc}</li>`).join("");
  }
  renderAnnouncements();

  announceForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = announceTitle.value.trim();
    const desc = announceDesc.value.trim();
    if (!title || !desc) return;

    announcements.push({ title, desc, date: new Date().toLocaleString() });
    localStorage.setItem("announcements", JSON.stringify(announcements));
    announceTitle.value = "";
    announceDesc.value = "";
    renderAnnouncements();
  });
}

// ===== DASHBOARD USER =====
if (window.location.pathname.includes("dashboard_user.html")) {
  const user = JSON.parse(localStorage.getItem("loggedUser") || "{}");
  if (!user.username || user.role !== "warga") {
    window.location.href = "login.html";
  }
  document.getElementById("userName").textContent = user.name;

  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
  });

  const userAnnouncements = document.getElementById("userAnnouncements");
  const announcements = JSON.parse(localStorage.getItem("announcements") || "[]");

  if (announcements.length === 0) {
    userAnnouncements.innerHTML = "<li>Belum ada pengumuman.</li>";
  } else {
    userAnnouncements.innerHTML = announcements.map(a => `<li><strong>${a.title}</strong><br>${a.desc}</li>`).join("");
  }
}
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
// ====== Simpan Data Register ======
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  // Register
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value;
      const username = document.getElementById("regUsername").value;
      const password = document.getElementById("regPassword").value;
      const role = document.getElementById("regRole").value;

      let users = JSON.parse(localStorage.getItem("users")) || [];
      const exists = users.find((u) => u.username === username);
      if (exists) {
        alert("Username sudah terdaftar!");
        return;
      }

      users.push({ name, username, password, role });
      localStorage.setItem("users", JSON.stringify(users));
      alert("Registrasi berhasil! Silakan login.");
      window.location.href = "login.html";
    });
  }

  // Login
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(
        (u) => u.username === username && u.password === password
      );

      if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        alert(`Selamat datang, ${user.name}!`);

        if (user.role === "admin") {
          window.location.href = "dashboard.html";
        } else {
          window.location.href = "dashboard_user.html";
        }
      } else {
        alert("Username atau password salah!");
      }
    });
  }
});

// ====== Logout ======
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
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

// 4️⃣ Ganti background gradasi dengan DOM
document.getElementById("changeBgBtn").addEventListener("click", () => {
  const colors = [
    "linear-gradient(135deg, #2e7d32, #66bb6a)",
    "linear-gradient(135deg, #1b5e20, #43a047)",
    "linear-gradient(135deg, #33691e, #76ff03)",
    "linear-gradient(135deg, #4caf50, #81c784)",
    "linear-gradient(135deg, #00796b, #26a69a)"
  ];

  const body = document.body;
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  body.style.background = randomColor;

  showToast("Warna latar berhasil diubah 🌿");
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = "toast show";
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}
// Popup Box 1: Alert sederhana
document.getElementById("showAlertBtn").addEventListener("click", () => {
  alert("Selamat datang di Website RT 05 / RW 12 🌿");
});

// Popup Box 2: Konfirmasi aksi
document.getElementById("confirmBtn").addEventListener("click", () => {
  const result = confirm("Apakah Anda yakin ingin melihat pengumuman?");
  if (result) {
    showToast("Menampilkan pengumuman terkini...");
  } else {
    showToast("Aksi dibatalkan.");
  }
});
const buttons = document.querySelectorAll(".btn-primary");
buttons.forEach(btn => {
  btn.addEventListener("mouseover", () => {
    btn.style.backgroundColor = "#1b5e20";
  });
  btn.addEventListener("mouseout", () => {
    btn.style.backgroundColor = "#2e7d32";
  });
});
window.addEventListener("scroll", () => {
  showToast("Anda sedang menggulir halaman...");
});
window.addEventListener("load", () => {
  showToast("Halaman berhasil dimuat ✔️");
});
// Simpan nama pengguna di localStorage
localStorage.setItem("namaWarga", "Nur Muhammad FRJ");

// Ambil data dummy dari JSON (simulasi fetch)
function getPengumuman() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Kerja bakti akan diadakan hari Minggu pukul 07.00 pagi!");
    }, 1000);
  });
}

// Panggil data menggunakan async/await
async function tampilkanPengumuman() {
  const pengumuman = await getPengumuman();
  showToast(pengumuman);
}

document.getElementById("confirmBtn").addEventListener("click", tampilkanPengumuman);
