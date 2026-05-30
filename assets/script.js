// ambil elemen di html jir NAHED BEGETE NI BOS
var a = document.getElementById("login");
var b = document.getElementById("register");
var c = document.getElementById("btn");

// CUMA STYLE HEHEHEHEHEHEHEHEHE
function register() {
  a.style.left = "-400px";
  b.style.left = "50px";
  c.style.left = "110px";
}

// CUMA STYLE
function login() {
  a.style.left = "50px";
  b.style.left = "450px";
  c.style.left = "0";
}

// Mengambil elemen form register
var formRegister = document.getElementById("register");
formRegister.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Registrasi Berhasil! Silakan masuk menggunakan akun Anda.");
  login();
});

var formLogin = document.getElementById("login");
formLogin.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Selamat datang kembali");
  // PINDAH KE WEB SEBELAH
  window.location.href = "home.html";
});
