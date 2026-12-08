// ================= 1. HITUNG MUNDUR =================
const hariMulai = new Date("2026-12-28T10:00:00+07:00");

function hitungMundur() {
  const sisa = hariMulai - new Date();
  if (sisa <= 0) {
    document.getElementById("waktu").textContent = "SUDAH DIMULAI!";
    return;
  }
  const hari = Math.floor(sisa / 86400000);
  const jam = Math.floor(sisa / 3600000) % 24;
  const menit = Math.floor(sisa / 60000) % 60;
  const detik = Math.floor(sisa / 1000) % 60;
  const dua = function (n) { return String(n).padStart(2, "0"); };
  document.getElementById("waktu").textContent = dua(hari) + " : " + dua(jam) + " : " + dua(menit) + " : " + dua(detik);
}
hitungMundur();
setInterval(hitungMundur, 1000);

// ================= 2. CAROUSEL TOY SQUAD =================
const kartu = document.querySelectorAll(".kartu-toy");
let aktif = 3;

function tampilkanKartu() {
  kartu.forEach(function (k) { k.classList.remove("aktif"); });
  kartu[aktif].classList.add("aktif");
}
document.getElementById("berikut").addEventListener("click", function () {
  aktif = (aktif + 1) % kartu.length;
  tampilkanKartu();
});
document.getElementById("sebelum").addEventListener("click", function () {
  aktif = (aktif - 1 + kartu.length) % kartu.length;
  tampilkanKartu();
});

// ================= 3. SLIDER ZONA PETUALANGAN =================
const zona = [
  { judul: "CLASSIC TOY ZONE", isi: "Mainan klasik seperti piano, puzzle, dan mobil-mobilan berubah menjadi digital." },
  { judul: "TOY ACTION ZONE", isi: "Mainan aksi melompat, menangkap, dan terbang melawan Glitch si pengganggu digital." },
  { judul: "SAFE PLAYZONE", isi: "Jadilah Toy Guardian yang menjaga Toyverse dari spam, hoaks, dan orang asing." },
];
let nomorZona = 0;

function tampilkanZona() {
  document.getElementById("judul-fitur").textContent = zona[nomorZona].judul;
  document.getElementById("isi-fitur").textContent = zona[nomorZona].isi;
  document.getElementById("nomor-fitur").textContent = "0" + (nomorZona + 1) + " / 03";
}
document.getElementById("fitur-berikut").addEventListener("click", function () {
  nomorZona = (nomorZona + 1) % zona.length;
  tampilkanZona();
});
document.getElementById("fitur-sebelum").addEventListener("click", function () {
  nomorZona = (nomorZona - 1 + zona.length) % zona.length;
  tampilkanZona();
});

// ================= 4. TAP ROBOT (dengan pesan digital awareness) =================
let koin = 0;
let energi = 100;

document.getElementById("robo-tap").addEventListener("click", function () {
  if (energi <= 0) return;
  koin = koin + 1;
  energi = energi - 5;
  document.getElementById("koin").textContent = koin;
  document.getElementById("energi").style.width = energi + "%";

  if (energi <= 0) {
    document.getElementById("pesan-tap").textContent = "Energi mata habis! Istirahat 20 detik, lihat yang jauh dulu ya.";
  } else {
    document.getElementById("pesan-tap").textContent = "+1 koin! Total " + koin + " koin.";
  }
});
