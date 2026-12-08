// ================= 1. MESIN KAPSUL TIPS (ACAK) =================
const daftarTips = [
  "Kata sandi itu rahasia, seperti sikat gigi: jangan dipinjamkan!",
  "Istirahatkan mata setiap 20 menit dengan melihat benda yang jauh.",
  "Jangan bagikan alamat rumah dan nama sekolah di internet.",
  "Hadiah gratis yang terlalu bagus? Hati-hati, bisa jadi jebakan.",
  "Minta izin orang tua sebelum mengunduh aplikasi atau game.",
  "Ada yang membuatmu tidak nyaman di internet? Ceritakan ke orang tua.",
  "Pikir dulu sebelum mengunggah. Yang sudah tersebar susah dihapus.",
  "Bersikap baik di internet, sama seperti di dunia nyata."
];
let jumlahKapsul = 0;

document.getElementById("putar").addEventListener("click", function () {
  const nomorAcak = Math.floor(Math.random() * daftarTips.length);
  const kubah = document.getElementById("kubah");
  const kertas = document.querySelector(".kertas-tips");

  // animasi mesin dikocok
  kubah.classList.add("kocok");
  document.getElementById("isi-tips").textContent = "Mengocok kapsul...";

  setTimeout(function () {
    kubah.classList.remove("kocok");
    kertas.classList.remove("buka");
    void kertas.offsetWidth; // supaya animasi bisa diulang
    kertas.classList.add("buka");

    document.getElementById("isi-tips").textContent = daftarTips[nomorAcak];
    jumlahKapsul = jumlahKapsul + 1;
    document.getElementById("jumlah-kapsul").textContent = jumlahKapsul;
  }, 1000);
});

// ================= 2. KUIS TOY GUARDIAN =================
let skor = 0;
const semuaSoal = document.querySelectorAll(".soal");

semuaSoal.forEach(function (soal) {
  const tombolJawaban = soal.querySelectorAll(".jawaban");

  tombolJawaban.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      if (tombol.dataset.benar === "ya") {
        tombol.classList.add("benar");
        soal.querySelector(".hasil").textContent = "✅ Tepat! Kamu Toy Guardian sejati.";
        skor = skor + 1;
        document.getElementById("skor").textContent = skor;
      } else {
        tombol.classList.add("salah");
        soal.querySelector(".hasil").textContent = "❌ Kurang tepat. Jawaban yang aman diberi warna hijau.";
        soal.querySelector('[data-benar="ya"]').classList.add("benar");
      }

      // kunci soal supaya tidak bisa dijawab dua kali
      tombolJawaban.forEach(function (t) { t.disabled = true; });
    });
  });
});

// ================= 3. SERTIFIKAT =================
document.getElementById("buat-sertifikat").addEventListener("click", function () {
  const nama = document.getElementById("nama").value.trim();

  if (nama === "") {
    document.getElementById("pesan-nama").textContent = "Tulis nama panggilanmu dulu ya!";
    return;
  }

  let pangkat = "Kadet";
  if (skor === 5) {
    pangkat = "Guardian Emas";
  } else if (skor >= 3) {
    pangkat = "Guardian Perak";
  }

  document.getElementById("nama-sertifikat").textContent = nama;
  document.getElementById("skor-sertifikat").textContent = skor;
  document.getElementById("pangkat").textContent = pangkat;
  document.getElementById("kartu-sertifikat").classList.add("jadi");
  document.getElementById("pesan-nama").textContent = "Selamat, " + nama + "! Sertifikatmu sudah jadi.";
});
