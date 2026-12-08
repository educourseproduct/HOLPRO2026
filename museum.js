// ================= 1. FILTER GALERI =================
const tombolFilter = document.querySelectorAll(".filter");
const semuaItem = document.querySelectorAll(".item");

tombolFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    const jenis = tombol.dataset.jenis;

    tombolFilter.forEach(function (t) { t.classList.remove("aktif-filter"); });
    tombol.classList.add("aktif-filter");

    semuaItem.forEach(function (item) {
      if (jenis === "semua" || item.classList.contains(jenis)) {
        item.classList.remove("sembunyi");
      } else {
        item.classList.add("sembunyi");
      }
    });
  });
});

// ================= 2. POP-UP DETAIL MAINAN =================
const popup = document.getElementById("popup");

semuaItem.forEach(function (item) {
  item.addEventListener("click", function () {
    document.getElementById("popup-foto").src = item.querySelector("img").src;
    document.getElementById("popup-nama").textContent = item.dataset.nama;
    document.getElementById("popup-info").textContent = item.dataset.info;
    document.getElementById("popup-tips").textContent = item.dataset.tips;
    document.getElementById("popup-label").textContent = item.querySelector(".label").textContent;
    popup.classList.add("muncul");
  });
});

document.getElementById("tutup").addEventListener("click", function () {
  popup.classList.remove("muncul");
});

// klik area gelap di luar kotak juga menutup pop-up
popup.addEventListener("click", function (e) {
  if (e.target === popup) {
    popup.classList.remove("muncul");
  }
});

// ================= 3. VOTING TIM KLASIK VS DIGITAL =================
let klasik = 0;
let digital = 0;

function perbaruiSuara() {
  const total = klasik + digital;
  const persenKlasik = Math.round(klasik / total * 100);
  const persenDigital = 100 - persenKlasik;

  document.getElementById("bar-klasik").style.width = persenKlasik + "%";
  document.getElementById("suara-klasik").textContent = "Klasik " + klasik + " suara (" + persenKlasik + "%)";
  document.getElementById("suara-digital").textContent = "Digital " + digital + " suara (" + persenDigital + "%)";

  if (klasik > digital) {
    document.getElementById("pesan-suara").textContent = "Tim Klasik memimpin! Jangan lupa main di luar rumah ya.";
  } else if (digital > klasik) {
    document.getElementById("pesan-suara").textContent = "Tim Digital memimpin! Ingat atur waktu layar ya.";
  } else {
    document.getElementById("pesan-suara").textContent = "Seri! Dua-duanya sama serunya.";
  }
}

document.getElementById("pilih-klasik").addEventListener("click", function () {
  klasik = klasik + 1;
  perbaruiSuara();
});

document.getElementById("pilih-digital").addEventListener("click", function () {
  digital = digital + 1;
  perbaruiSuara();
});
